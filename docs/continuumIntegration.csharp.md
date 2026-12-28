# `continuumIntegration` Submodule <a name="`continuumIntegration` Submodule" id="@cdktn/provider-aws.continuumIntegration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ContinuumIntegration <a name="ContinuumIntegration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration | aws_continuum_integration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegration(Construct Scope, string Id, ContinuumIntegrationConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig">ContinuumIntegrationConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.config"></a>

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

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutProviderConfiguration` <a name="PutProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.putProviderConfiguration"></a>

```csharp
private void PutProviderConfiguration(IResolvable|ContinuumIntegrationProviderConfiguration[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.putProviderConfiguration.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]

---

##### `ResetProviderConfiguration` <a name="ResetProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetProviderConfiguration"></a>

```csharp
private void ResetProviderConfiguration()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetRegion"></a>

```csharp
private void ResetRegion()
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

```csharp
using Io.Cdktn.Providers.Aws;

ContinuumIntegration.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Aws;

ContinuumIntegration.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Aws;

ContinuumIntegration.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Aws;

ContinuumIntegration.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a ContinuumIntegration resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the ContinuumIntegration to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing ContinuumIntegration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the ContinuumIntegration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.integrationType">IntegrationType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfiguration">ProviderConfiguration</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList">ContinuumIntegrationProviderConfigurationList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfigurationInput">ProviderConfigurationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.regionInput">RegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.region">Region</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `IntegrationType`<sup>Required</sup> <a name="IntegrationType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.integrationType"></a>

```csharp
public string IntegrationType { get; }
```

- *Type:* string

---

##### `ProviderConfiguration`<sup>Required</sup> <a name="ProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfiguration"></a>

```csharp
public ContinuumIntegrationProviderConfigurationList ProviderConfiguration { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList">ContinuumIntegrationProviderConfigurationList</a>

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ProviderConfigurationInput`<sup>Optional</sup> <a name="ProviderConfigurationInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfigurationInput"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfiguration[] ProviderConfigurationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.regionInput"></a>

```csharp
public string RegionInput { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.region"></a>

```csharp
public string Region { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### ContinuumIntegrationConfig <a name="ContinuumIntegrationConfig" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Name,
    IResolvable|ContinuumIntegrationProviderConfiguration[] ProviderConfiguration = null,
    string Region = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.name">Name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#name \| ContinuumIntegration#name}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.providerConfiguration">ProviderConfiguration</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]</code> | provider_configuration block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.region">Region</a></code> | <code>string</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#name | ContinuumIntegration#name}.

---

##### `ProviderConfiguration`<sup>Optional</sup> <a name="ProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.providerConfiguration"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfiguration[] ProviderConfiguration { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]

provider_configuration block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#provider_configuration | ContinuumIntegration#provider_configuration}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.region"></a>

```csharp
public string Region { get; set; }
```

- *Type:* string

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#region | ContinuumIntegration#region}

---

### ContinuumIntegrationProviderConfiguration <a name="ContinuumIntegrationProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfiguration {
    IResolvable|ContinuumIntegrationProviderConfigurationGithub[] Github = null,
    IResolvable|ContinuumIntegrationProviderConfigurationGitlab[] Gitlab = null,
    IResolvable|ContinuumIntegrationProviderConfigurationS3[] S3 = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.github">Github</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]</code> | github block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.gitlab">Gitlab</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]</code> | gitlab block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.s3">S3</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]</code> | s3 block. |

---

##### `Github`<sup>Optional</sup> <a name="Github" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.github"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGithub[] Github { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]

github block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#github | ContinuumIntegration#github}

---

##### `Gitlab`<sup>Optional</sup> <a name="Gitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.gitlab"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGitlab[] Gitlab { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]

gitlab block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#gitlab | ContinuumIntegration#gitlab}

---

##### `S3`<sup>Optional</sup> <a name="S3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.s3"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationS3[] S3 { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]

s3 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#s3 | ContinuumIntegration#s3}

---

### ContinuumIntegrationProviderConfigurationGithub <a name="ContinuumIntegrationProviderConfigurationGithub" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationGithub {
    IResolvable|ContinuumIntegrationProviderConfigurationGithubAuthorization[] Authorization = null,
    string OrganizationName = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.authorization">Authorization</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]</code> | authorization block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.organizationName">OrganizationName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#organization_name \| ContinuumIntegration#organization_name}. |

---

##### `Authorization`<sup>Optional</sup> <a name="Authorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.authorization"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGithubAuthorization[] Authorization { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]

authorization block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#authorization | ContinuumIntegration#authorization}

---

##### `OrganizationName`<sup>Optional</sup> <a name="OrganizationName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.organizationName"></a>

```csharp
public string OrganizationName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#organization_name | ContinuumIntegration#organization_name}.

---

### ContinuumIntegrationProviderConfigurationGithubAuthorization <a name="ContinuumIntegrationProviderConfigurationGithubAuthorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationGithubAuthorization {
    string AuthorizationCode,
    string State,
    string RedirectUrl = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.authorizationCode">AuthorizationCode</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#authorization_code \| ContinuumIntegration#authorization_code}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.state">State</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#state \| ContinuumIntegration#state}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.redirectUrl">RedirectUrl</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#redirect_url \| ContinuumIntegration#redirect_url}. |

---

##### `AuthorizationCode`<sup>Required</sup> <a name="AuthorizationCode" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.authorizationCode"></a>

```csharp
public string AuthorizationCode { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#authorization_code | ContinuumIntegration#authorization_code}.

---

##### `State`<sup>Required</sup> <a name="State" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.state"></a>

```csharp
public string State { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#state | ContinuumIntegration#state}.

---

##### `RedirectUrl`<sup>Optional</sup> <a name="RedirectUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.redirectUrl"></a>

```csharp
public string RedirectUrl { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#redirect_url | ContinuumIntegration#redirect_url}.

---

### ContinuumIntegrationProviderConfigurationGitlab <a name="ContinuumIntegrationProviderConfigurationGitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationGitlab {
    string AccessToken,
    string InstanceUrl,
    string TargetPath,
    string TargetType
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.accessToken">AccessToken</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#access_token \| ContinuumIntegration#access_token}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.instanceUrl">InstanceUrl</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#instance_url \| ContinuumIntegration#instance_url}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetPath">TargetPath</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_path \| ContinuumIntegration#target_path}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetType">TargetType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_type \| ContinuumIntegration#target_type}. |

---

##### `AccessToken`<sup>Required</sup> <a name="AccessToken" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.accessToken"></a>

```csharp
public string AccessToken { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#access_token | ContinuumIntegration#access_token}.

---

##### `InstanceUrl`<sup>Required</sup> <a name="InstanceUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.instanceUrl"></a>

```csharp
public string InstanceUrl { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#instance_url | ContinuumIntegration#instance_url}.

---

##### `TargetPath`<sup>Required</sup> <a name="TargetPath" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetPath"></a>

```csharp
public string TargetPath { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_path | ContinuumIntegration#target_path}.

---

##### `TargetType`<sup>Required</sup> <a name="TargetType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetType"></a>

```csharp
public string TargetType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_type | ContinuumIntegration#target_type}.

---

### ContinuumIntegrationProviderConfigurationS3 <a name="ContinuumIntegrationProviderConfigurationS3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationS3 {
    string Bucket,
    string ExternalId,
    string RoleArn
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.bucket">Bucket</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#bucket \| ContinuumIntegration#bucket}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.externalId">ExternalId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#external_id \| ContinuumIntegration#external_id}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.roleArn">RoleArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#role_arn \| ContinuumIntegration#role_arn}. |

---

##### `Bucket`<sup>Required</sup> <a name="Bucket" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.bucket"></a>

```csharp
public string Bucket { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#bucket | ContinuumIntegration#bucket}.

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.externalId"></a>

```csharp
public string ExternalId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#external_id | ContinuumIntegration#external_id}.

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#role_arn | ContinuumIntegration#role_arn}.

---

## Classes <a name="Classes" id="Classes"></a>

### ContinuumIntegrationProviderConfigurationGithubAuthorizationList <a name="ContinuumIntegrationProviderConfigurationGithubAuthorizationList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationGithubAuthorizationList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.get"></a>

```csharp
private ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGithubAuthorization[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]

---


### ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference <a name="ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetRedirectUrl` <a name="ResetRedirectUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resetRedirectUrl"></a>

```csharp
private void ResetRedirectUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCodeInput">AuthorizationCodeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrlInput">RedirectUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.stateInput">StateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCode">AuthorizationCode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrl">RedirectUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.state">State</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthorizationCodeInput`<sup>Optional</sup> <a name="AuthorizationCodeInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCodeInput"></a>

```csharp
public string AuthorizationCodeInput { get; }
```

- *Type:* string

---

##### `RedirectUrlInput`<sup>Optional</sup> <a name="RedirectUrlInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrlInput"></a>

```csharp
public string RedirectUrlInput { get; }
```

- *Type:* string

---

##### `StateInput`<sup>Optional</sup> <a name="StateInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.stateInput"></a>

```csharp
public string StateInput { get; }
```

- *Type:* string

---

##### `AuthorizationCode`<sup>Required</sup> <a name="AuthorizationCode" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCode"></a>

```csharp
public string AuthorizationCode { get; }
```

- *Type:* string

---

##### `RedirectUrl`<sup>Required</sup> <a name="RedirectUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrl"></a>

```csharp
public string RedirectUrl { get; }
```

- *Type:* string

---

##### `State`<sup>Required</sup> <a name="State" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.state"></a>

```csharp
public string State { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGithubAuthorization InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>

---


### ContinuumIntegrationProviderConfigurationGithubList <a name="ContinuumIntegrationProviderConfigurationGithubList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationGithubList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.get"></a>

```csharp
private ContinuumIntegrationProviderConfigurationGithubOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGithub[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]

---


### ContinuumIntegrationProviderConfigurationGithubOutputReference <a name="ContinuumIntegrationProviderConfigurationGithubOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationGithubOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAuthorization` <a name="PutAuthorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.putAuthorization"></a>

```csharp
private void PutAuthorization(IResolvable|ContinuumIntegrationProviderConfigurationGithubAuthorization[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.putAuthorization.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]

---

##### `ResetAuthorization` <a name="ResetAuthorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetAuthorization"></a>

```csharp
private void ResetAuthorization()
```

##### `ResetOrganizationName` <a name="ResetOrganizationName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetOrganizationName"></a>

```csharp
private void ResetOrganizationName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorization">Authorization</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList">ContinuumIntegrationProviderConfigurationGithubAuthorizationList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorizationInput">AuthorizationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationNameInput">OrganizationNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationName">OrganizationName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Authorization`<sup>Required</sup> <a name="Authorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorization"></a>

```csharp
public ContinuumIntegrationProviderConfigurationGithubAuthorizationList Authorization { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList">ContinuumIntegrationProviderConfigurationGithubAuthorizationList</a>

---

##### `AuthorizationInput`<sup>Optional</sup> <a name="AuthorizationInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorizationInput"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGithubAuthorization[] AuthorizationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]

---

##### `OrganizationNameInput`<sup>Optional</sup> <a name="OrganizationNameInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationNameInput"></a>

```csharp
public string OrganizationNameInput { get; }
```

- *Type:* string

---

##### `OrganizationName`<sup>Required</sup> <a name="OrganizationName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationName"></a>

```csharp
public string OrganizationName { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGithub InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>

---


### ContinuumIntegrationProviderConfigurationGitlabList <a name="ContinuumIntegrationProviderConfigurationGitlabList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationGitlabList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.get"></a>

```csharp
private ContinuumIntegrationProviderConfigurationGitlabOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGitlab[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]

---


### ContinuumIntegrationProviderConfigurationGitlabOutputReference <a name="ContinuumIntegrationProviderConfigurationGitlabOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationGitlabOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.expiresAt">ExpiresAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.tokenRotation">TokenRotation</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessTokenInput">AccessTokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrlInput">InstanceUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPathInput">TargetPathInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetTypeInput">TargetTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessToken">AccessToken</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrl">InstanceUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPath">TargetPath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetType">TargetType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExpiresAt`<sup>Required</sup> <a name="ExpiresAt" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.expiresAt"></a>

```csharp
public string ExpiresAt { get; }
```

- *Type:* string

---

##### `TokenRotation`<sup>Required</sup> <a name="TokenRotation" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.tokenRotation"></a>

```csharp
public string TokenRotation { get; }
```

- *Type:* string

---

##### `AccessTokenInput`<sup>Optional</sup> <a name="AccessTokenInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessTokenInput"></a>

```csharp
public string AccessTokenInput { get; }
```

- *Type:* string

---

##### `InstanceUrlInput`<sup>Optional</sup> <a name="InstanceUrlInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrlInput"></a>

```csharp
public string InstanceUrlInput { get; }
```

- *Type:* string

---

##### `TargetPathInput`<sup>Optional</sup> <a name="TargetPathInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPathInput"></a>

```csharp
public string TargetPathInput { get; }
```

- *Type:* string

---

##### `TargetTypeInput`<sup>Optional</sup> <a name="TargetTypeInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetTypeInput"></a>

```csharp
public string TargetTypeInput { get; }
```

- *Type:* string

---

##### `AccessToken`<sup>Required</sup> <a name="AccessToken" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessToken"></a>

```csharp
public string AccessToken { get; }
```

- *Type:* string

---

##### `InstanceUrl`<sup>Required</sup> <a name="InstanceUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrl"></a>

```csharp
public string InstanceUrl { get; }
```

- *Type:* string

---

##### `TargetPath`<sup>Required</sup> <a name="TargetPath" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPath"></a>

```csharp
public string TargetPath { get; }
```

- *Type:* string

---

##### `TargetType`<sup>Required</sup> <a name="TargetType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetType"></a>

```csharp
public string TargetType { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGitlab InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>

---


### ContinuumIntegrationProviderConfigurationList <a name="ContinuumIntegrationProviderConfigurationList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.get"></a>

```csharp
private ContinuumIntegrationProviderConfigurationOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfiguration[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]

---


### ContinuumIntegrationProviderConfigurationOutputReference <a name="ContinuumIntegrationProviderConfigurationOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutGithub` <a name="PutGithub" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGithub"></a>

```csharp
private void PutGithub(IResolvable|ContinuumIntegrationProviderConfigurationGithub[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGithub.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]

---

##### `PutGitlab` <a name="PutGitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGitlab"></a>

```csharp
private void PutGitlab(IResolvable|ContinuumIntegrationProviderConfigurationGitlab[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGitlab.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]

---

##### `PutS3` <a name="PutS3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putS3"></a>

```csharp
private void PutS3(IResolvable|ContinuumIntegrationProviderConfigurationS3[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putS3.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]

---

##### `ResetGithub` <a name="ResetGithub" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGithub"></a>

```csharp
private void ResetGithub()
```

##### `ResetGitlab` <a name="ResetGitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGitlab"></a>

```csharp
private void ResetGitlab()
```

##### `ResetS3` <a name="ResetS3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetS3"></a>

```csharp
private void ResetS3()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.github">Github</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList">ContinuumIntegrationProviderConfigurationGithubList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlab">Gitlab</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList">ContinuumIntegrationProviderConfigurationGitlabList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3">S3</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List">ContinuumIntegrationProviderConfigurationS3List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.githubInput">GithubInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlabInput">GitlabInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3Input">S3Input</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Github`<sup>Required</sup> <a name="Github" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.github"></a>

```csharp
public ContinuumIntegrationProviderConfigurationGithubList Github { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList">ContinuumIntegrationProviderConfigurationGithubList</a>

---

##### `Gitlab`<sup>Required</sup> <a name="Gitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlab"></a>

```csharp
public ContinuumIntegrationProviderConfigurationGitlabList Gitlab { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList">ContinuumIntegrationProviderConfigurationGitlabList</a>

---

##### `S3`<sup>Required</sup> <a name="S3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3"></a>

```csharp
public ContinuumIntegrationProviderConfigurationS3List S3 { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List">ContinuumIntegrationProviderConfigurationS3List</a>

---

##### `GithubInput`<sup>Optional</sup> <a name="GithubInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.githubInput"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGithub[] GithubInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]

---

##### `GitlabInput`<sup>Optional</sup> <a name="GitlabInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlabInput"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationGitlab[] GitlabInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]

---

##### `S3Input`<sup>Optional</sup> <a name="S3Input" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3Input"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationS3[] S3Input { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfiguration InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>

---


### ContinuumIntegrationProviderConfigurationS3List <a name="ContinuumIntegrationProviderConfigurationS3List" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationS3List(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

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

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.get"></a>

```csharp
private ContinuumIntegrationProviderConfigurationS3OutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationS3[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]

---


### ContinuumIntegrationProviderConfigurationS3OutputReference <a name="ContinuumIntegrationProviderConfigurationS3OutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new ContinuumIntegrationProviderConfigurationS3OutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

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

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucketInput">BucketInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalIdInput">ExternalIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucket">Bucket</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalId">ExternalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BucketInput`<sup>Optional</sup> <a name="BucketInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucketInput"></a>

```csharp
public string BucketInput { get; }
```

- *Type:* string

---

##### `ExternalIdInput`<sup>Optional</sup> <a name="ExternalIdInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalIdInput"></a>

```csharp
public string ExternalIdInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `Bucket`<sup>Required</sup> <a name="Bucket" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucket"></a>

```csharp
public string Bucket { get; }
```

- *Type:* string

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalId"></a>

```csharp
public string ExternalId { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.internalValue"></a>

```csharp
public IResolvable|ContinuumIntegrationProviderConfigurationS3 InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>

---



