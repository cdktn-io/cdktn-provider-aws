# `continuumIntegration` Submodule <a name="`continuumIntegration` Submodule" id="@cdktn/provider-aws.continuumIntegration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ContinuumIntegration <a name="ContinuumIntegration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration | aws_continuum_integration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegration(scope Construct, id *string, config ContinuumIntegrationConfig) ContinuumIntegration
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig">ContinuumIntegrationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig">ContinuumIntegrationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.putProviderConfiguration">PutProviderConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetProviderConfiguration">ResetProviderConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetRegion">ResetRegion</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutProviderConfiguration` <a name="PutProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.putProviderConfiguration"></a>

```go
func PutProviderConfiguration(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.putProviderConfiguration.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetProviderConfiguration` <a name="ResetProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetProviderConfiguration"></a>

```go
func ResetProviderConfiguration()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetRegion"></a>

```go
func ResetRegion()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a ContinuumIntegration resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.ContinuumIntegration_IsConstruct(x interface{}) *bool
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.ContinuumIntegration_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.ContinuumIntegration_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.ContinuumIntegration_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a ContinuumIntegration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the ContinuumIntegration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing ContinuumIntegration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the ContinuumIntegration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.arn">Arn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.integrationType">IntegrationType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfiguration">ProviderConfiguration</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList">ContinuumIntegrationProviderConfigurationList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfigurationInput">ProviderConfigurationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.regionInput">RegionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.region">Region</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.arn"></a>

```go
func Arn() *string
```

- *Type:* *string

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `IntegrationType`<sup>Required</sup> <a name="IntegrationType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.integrationType"></a>

```go
func IntegrationType() *string
```

- *Type:* *string

---

##### `ProviderConfiguration`<sup>Required</sup> <a name="ProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfiguration"></a>

```go
func ProviderConfiguration() ContinuumIntegrationProviderConfigurationList
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList">ContinuumIntegrationProviderConfigurationList</a>

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ProviderConfigurationInput`<sup>Optional</sup> <a name="ProviderConfigurationInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfigurationInput"></a>

```go
func ProviderConfigurationInput() interface{}
```

- *Type:* interface{}

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.regionInput"></a>

```go
func RegionInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.region"></a>

```go
func Region() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### ContinuumIntegrationConfig <a name="ContinuumIntegrationConfig" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

&continuumintegration.ContinuumIntegrationConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Name: *string,
	ProviderConfiguration: interface{},
	Region: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#name \| ContinuumIntegration#name}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.providerConfiguration">ProviderConfiguration</a></code> | <code>interface{}</code> | provider_configuration block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.region">Region</a></code> | <code>*string</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#name | ContinuumIntegration#name}.

---

##### `ProviderConfiguration`<sup>Optional</sup> <a name="ProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.providerConfiguration"></a>

```go
ProviderConfiguration interface{}
```

- *Type:* interface{}

provider_configuration block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#provider_configuration | ContinuumIntegration#provider_configuration}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.region"></a>

```go
Region *string
```

- *Type:* *string

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#region | ContinuumIntegration#region}

---

### ContinuumIntegrationProviderConfiguration <a name="ContinuumIntegrationProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

&continuumintegration.ContinuumIntegrationProviderConfiguration {
	Github: interface{},
	Gitlab: interface{},
	S3: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.github">Github</a></code> | <code>interface{}</code> | github block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.gitlab">Gitlab</a></code> | <code>interface{}</code> | gitlab block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.s3">S3</a></code> | <code>interface{}</code> | s3 block. |

---

##### `Github`<sup>Optional</sup> <a name="Github" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.github"></a>

```go
Github interface{}
```

- *Type:* interface{}

github block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#github | ContinuumIntegration#github}

---

##### `Gitlab`<sup>Optional</sup> <a name="Gitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.gitlab"></a>

```go
Gitlab interface{}
```

- *Type:* interface{}

gitlab block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#gitlab | ContinuumIntegration#gitlab}

---

##### `S3`<sup>Optional</sup> <a name="S3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.s3"></a>

```go
S3 interface{}
```

- *Type:* interface{}

s3 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#s3 | ContinuumIntegration#s3}

---

### ContinuumIntegrationProviderConfigurationGithub <a name="ContinuumIntegrationProviderConfigurationGithub" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

&continuumintegration.ContinuumIntegrationProviderConfigurationGithub {
	Authorization: interface{},
	OrganizationName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.authorization">Authorization</a></code> | <code>interface{}</code> | authorization block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.organizationName">OrganizationName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#organization_name \| ContinuumIntegration#organization_name}. |

---

##### `Authorization`<sup>Optional</sup> <a name="Authorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.authorization"></a>

```go
Authorization interface{}
```

- *Type:* interface{}

authorization block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#authorization | ContinuumIntegration#authorization}

---

##### `OrganizationName`<sup>Optional</sup> <a name="OrganizationName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.organizationName"></a>

```go
OrganizationName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#organization_name | ContinuumIntegration#organization_name}.

---

### ContinuumIntegrationProviderConfigurationGithubAuthorization <a name="ContinuumIntegrationProviderConfigurationGithubAuthorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

&continuumintegration.ContinuumIntegrationProviderConfigurationGithubAuthorization {
	AuthorizationCode: *string,
	State: *string,
	RedirectUrl: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.authorizationCode">AuthorizationCode</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#authorization_code \| ContinuumIntegration#authorization_code}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.state">State</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#state \| ContinuumIntegration#state}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.redirectUrl">RedirectUrl</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#redirect_url \| ContinuumIntegration#redirect_url}. |

---

##### `AuthorizationCode`<sup>Required</sup> <a name="AuthorizationCode" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.authorizationCode"></a>

```go
AuthorizationCode *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#authorization_code | ContinuumIntegration#authorization_code}.

---

##### `State`<sup>Required</sup> <a name="State" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.state"></a>

```go
State *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#state | ContinuumIntegration#state}.

---

##### `RedirectUrl`<sup>Optional</sup> <a name="RedirectUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.redirectUrl"></a>

```go
RedirectUrl *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#redirect_url | ContinuumIntegration#redirect_url}.

---

### ContinuumIntegrationProviderConfigurationGitlab <a name="ContinuumIntegrationProviderConfigurationGitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

&continuumintegration.ContinuumIntegrationProviderConfigurationGitlab {
	AccessToken: *string,
	InstanceUrl: *string,
	TargetPath: *string,
	TargetType: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.accessToken">AccessToken</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#access_token \| ContinuumIntegration#access_token}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.instanceUrl">InstanceUrl</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#instance_url \| ContinuumIntegration#instance_url}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetPath">TargetPath</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_path \| ContinuumIntegration#target_path}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetType">TargetType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_type \| ContinuumIntegration#target_type}. |

---

##### `AccessToken`<sup>Required</sup> <a name="AccessToken" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.accessToken"></a>

```go
AccessToken *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#access_token | ContinuumIntegration#access_token}.

---

##### `InstanceUrl`<sup>Required</sup> <a name="InstanceUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.instanceUrl"></a>

```go
InstanceUrl *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#instance_url | ContinuumIntegration#instance_url}.

---

##### `TargetPath`<sup>Required</sup> <a name="TargetPath" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetPath"></a>

```go
TargetPath *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_path | ContinuumIntegration#target_path}.

---

##### `TargetType`<sup>Required</sup> <a name="TargetType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetType"></a>

```go
TargetType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_type | ContinuumIntegration#target_type}.

---

### ContinuumIntegrationProviderConfigurationS3 <a name="ContinuumIntegrationProviderConfigurationS3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

&continuumintegration.ContinuumIntegrationProviderConfigurationS3 {
	Bucket: *string,
	ExternalId: *string,
	RoleArn: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.bucket">Bucket</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#bucket \| ContinuumIntegration#bucket}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.externalId">ExternalId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#external_id \| ContinuumIntegration#external_id}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.roleArn">RoleArn</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#role_arn \| ContinuumIntegration#role_arn}. |

---

##### `Bucket`<sup>Required</sup> <a name="Bucket" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.bucket"></a>

```go
Bucket *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#bucket | ContinuumIntegration#bucket}.

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.externalId"></a>

```go
ExternalId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#external_id | ContinuumIntegration#external_id}.

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.roleArn"></a>

```go
RoleArn *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#role_arn | ContinuumIntegration#role_arn}.

---

## Classes <a name="Classes" id="Classes"></a>

### ContinuumIntegrationProviderConfigurationGithubAuthorizationList <a name="ContinuumIntegrationProviderConfigurationGithubAuthorizationList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationGithubAuthorizationList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) ContinuumIntegrationProviderConfigurationGithubAuthorizationList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.get"></a>

```go
func Get(index *f64) ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference <a name="ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resetRedirectUrl">ResetRedirectUrl</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetRedirectUrl` <a name="ResetRedirectUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resetRedirectUrl"></a>

```go
func ResetRedirectUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCodeInput">AuthorizationCodeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrlInput">RedirectUrlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.stateInput">StateInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCode">AuthorizationCode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrl">RedirectUrl</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.state">State</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AuthorizationCodeInput`<sup>Optional</sup> <a name="AuthorizationCodeInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCodeInput"></a>

```go
func AuthorizationCodeInput() *string
```

- *Type:* *string

---

##### `RedirectUrlInput`<sup>Optional</sup> <a name="RedirectUrlInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrlInput"></a>

```go
func RedirectUrlInput() *string
```

- *Type:* *string

---

##### `StateInput`<sup>Optional</sup> <a name="StateInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.stateInput"></a>

```go
func StateInput() *string
```

- *Type:* *string

---

##### `AuthorizationCode`<sup>Required</sup> <a name="AuthorizationCode" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCode"></a>

```go
func AuthorizationCode() *string
```

- *Type:* *string

---

##### `RedirectUrl`<sup>Required</sup> <a name="RedirectUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrl"></a>

```go
func RedirectUrl() *string
```

- *Type:* *string

---

##### `State`<sup>Required</sup> <a name="State" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.state"></a>

```go
func State() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ContinuumIntegrationProviderConfigurationGithubList <a name="ContinuumIntegrationProviderConfigurationGithubList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationGithubList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) ContinuumIntegrationProviderConfigurationGithubList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.get"></a>

```go
func Get(index *f64) ContinuumIntegrationProviderConfigurationGithubOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ContinuumIntegrationProviderConfigurationGithubOutputReference <a name="ContinuumIntegrationProviderConfigurationGithubOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationGithubOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) ContinuumIntegrationProviderConfigurationGithubOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.putAuthorization">PutAuthorization</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetAuthorization">ResetAuthorization</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetOrganizationName">ResetOrganizationName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAuthorization` <a name="PutAuthorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.putAuthorization"></a>

```go
func PutAuthorization(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.putAuthorization.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetAuthorization` <a name="ResetAuthorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetAuthorization"></a>

```go
func ResetAuthorization()
```

##### `ResetOrganizationName` <a name="ResetOrganizationName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetOrganizationName"></a>

```go
func ResetOrganizationName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorization">Authorization</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList">ContinuumIntegrationProviderConfigurationGithubAuthorizationList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorizationInput">AuthorizationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationNameInput">OrganizationNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationName">OrganizationName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Authorization`<sup>Required</sup> <a name="Authorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorization"></a>

```go
func Authorization() ContinuumIntegrationProviderConfigurationGithubAuthorizationList
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList">ContinuumIntegrationProviderConfigurationGithubAuthorizationList</a>

---

##### `AuthorizationInput`<sup>Optional</sup> <a name="AuthorizationInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorizationInput"></a>

```go
func AuthorizationInput() interface{}
```

- *Type:* interface{}

---

##### `OrganizationNameInput`<sup>Optional</sup> <a name="OrganizationNameInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationNameInput"></a>

```go
func OrganizationNameInput() *string
```

- *Type:* *string

---

##### `OrganizationName`<sup>Required</sup> <a name="OrganizationName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationName"></a>

```go
func OrganizationName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ContinuumIntegrationProviderConfigurationGitlabList <a name="ContinuumIntegrationProviderConfigurationGitlabList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationGitlabList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) ContinuumIntegrationProviderConfigurationGitlabList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.get"></a>

```go
func Get(index *f64) ContinuumIntegrationProviderConfigurationGitlabOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ContinuumIntegrationProviderConfigurationGitlabOutputReference <a name="ContinuumIntegrationProviderConfigurationGitlabOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationGitlabOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) ContinuumIntegrationProviderConfigurationGitlabOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.expiresAt">ExpiresAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.tokenRotation">TokenRotation</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessTokenInput">AccessTokenInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrlInput">InstanceUrlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPathInput">TargetPathInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetTypeInput">TargetTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessToken">AccessToken</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrl">InstanceUrl</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPath">TargetPath</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetType">TargetType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ExpiresAt`<sup>Required</sup> <a name="ExpiresAt" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.expiresAt"></a>

```go
func ExpiresAt() *string
```

- *Type:* *string

---

##### `TokenRotation`<sup>Required</sup> <a name="TokenRotation" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.tokenRotation"></a>

```go
func TokenRotation() *string
```

- *Type:* *string

---

##### `AccessTokenInput`<sup>Optional</sup> <a name="AccessTokenInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessTokenInput"></a>

```go
func AccessTokenInput() *string
```

- *Type:* *string

---

##### `InstanceUrlInput`<sup>Optional</sup> <a name="InstanceUrlInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrlInput"></a>

```go
func InstanceUrlInput() *string
```

- *Type:* *string

---

##### `TargetPathInput`<sup>Optional</sup> <a name="TargetPathInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPathInput"></a>

```go
func TargetPathInput() *string
```

- *Type:* *string

---

##### `TargetTypeInput`<sup>Optional</sup> <a name="TargetTypeInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetTypeInput"></a>

```go
func TargetTypeInput() *string
```

- *Type:* *string

---

##### `AccessToken`<sup>Required</sup> <a name="AccessToken" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessToken"></a>

```go
func AccessToken() *string
```

- *Type:* *string

---

##### `InstanceUrl`<sup>Required</sup> <a name="InstanceUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrl"></a>

```go
func InstanceUrl() *string
```

- *Type:* *string

---

##### `TargetPath`<sup>Required</sup> <a name="TargetPath" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPath"></a>

```go
func TargetPath() *string
```

- *Type:* *string

---

##### `TargetType`<sup>Required</sup> <a name="TargetType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetType"></a>

```go
func TargetType() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ContinuumIntegrationProviderConfigurationList <a name="ContinuumIntegrationProviderConfigurationList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) ContinuumIntegrationProviderConfigurationList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.get"></a>

```go
func Get(index *f64) ContinuumIntegrationProviderConfigurationOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ContinuumIntegrationProviderConfigurationOutputReference <a name="ContinuumIntegrationProviderConfigurationOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) ContinuumIntegrationProviderConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGithub">PutGithub</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGitlab">PutGitlab</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putS3">PutS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGithub">ResetGithub</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGitlab">ResetGitlab</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetS3">ResetS3</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutGithub` <a name="PutGithub" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGithub"></a>

```go
func PutGithub(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGithub.parameter.value"></a>

- *Type:* interface{}

---

##### `PutGitlab` <a name="PutGitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGitlab"></a>

```go
func PutGitlab(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGitlab.parameter.value"></a>

- *Type:* interface{}

---

##### `PutS3` <a name="PutS3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putS3"></a>

```go
func PutS3(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putS3.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetGithub` <a name="ResetGithub" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGithub"></a>

```go
func ResetGithub()
```

##### `ResetGitlab` <a name="ResetGitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGitlab"></a>

```go
func ResetGitlab()
```

##### `ResetS3` <a name="ResetS3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetS3"></a>

```go
func ResetS3()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.github">Github</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList">ContinuumIntegrationProviderConfigurationGithubList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlab">Gitlab</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList">ContinuumIntegrationProviderConfigurationGitlabList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3">S3</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List">ContinuumIntegrationProviderConfigurationS3List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.githubInput">GithubInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlabInput">GitlabInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3Input">S3Input</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Github`<sup>Required</sup> <a name="Github" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.github"></a>

```go
func Github() ContinuumIntegrationProviderConfigurationGithubList
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList">ContinuumIntegrationProviderConfigurationGithubList</a>

---

##### `Gitlab`<sup>Required</sup> <a name="Gitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlab"></a>

```go
func Gitlab() ContinuumIntegrationProviderConfigurationGitlabList
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList">ContinuumIntegrationProviderConfigurationGitlabList</a>

---

##### `S3`<sup>Required</sup> <a name="S3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3"></a>

```go
func S3() ContinuumIntegrationProviderConfigurationS3List
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List">ContinuumIntegrationProviderConfigurationS3List</a>

---

##### `GithubInput`<sup>Optional</sup> <a name="GithubInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.githubInput"></a>

```go
func GithubInput() interface{}
```

- *Type:* interface{}

---

##### `GitlabInput`<sup>Optional</sup> <a name="GitlabInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlabInput"></a>

```go
func GitlabInput() interface{}
```

- *Type:* interface{}

---

##### `S3Input`<sup>Optional</sup> <a name="S3Input" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3Input"></a>

```go
func S3Input() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ContinuumIntegrationProviderConfigurationS3List <a name="ContinuumIntegrationProviderConfigurationS3List" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationS3List(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) ContinuumIntegrationProviderConfigurationS3List
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.get"></a>

```go
func Get(index *f64) ContinuumIntegrationProviderConfigurationS3OutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ContinuumIntegrationProviderConfigurationS3OutputReference <a name="ContinuumIntegrationProviderConfigurationS3OutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/continuum/v27/continuumintegration"

continuumintegration.NewContinuumIntegrationProviderConfigurationS3OutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) ContinuumIntegrationProviderConfigurationS3OutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucketInput">BucketInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalIdInput">ExternalIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucket">Bucket</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalId">ExternalId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArn">RoleArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketInput`<sup>Optional</sup> <a name="BucketInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucketInput"></a>

```go
func BucketInput() *string
```

- *Type:* *string

---

##### `ExternalIdInput`<sup>Optional</sup> <a name="ExternalIdInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalIdInput"></a>

```go
func ExternalIdInput() *string
```

- *Type:* *string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArnInput"></a>

```go
func RoleArnInput() *string
```

- *Type:* *string

---

##### `Bucket`<sup>Required</sup> <a name="Bucket" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucket"></a>

```go
func Bucket() *string
```

- *Type:* *string

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalId"></a>

```go
func ExternalId() *string
```

- *Type:* *string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArn"></a>

```go
func RoleArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



