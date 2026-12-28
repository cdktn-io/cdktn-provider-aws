# `mailmanagerRuleSet` Submodule <a name="`mailmanagerRuleSet` Submodule" id="@cdktn/provider-aws.mailmanagerRuleSet"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### MailmanagerRuleSet <a name="MailmanagerRuleSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set | aws_mailmanager_rule_set}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSet(Construct Scope, string Id, MailmanagerRuleSetConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig">MailmanagerRuleSetConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig">MailmanagerRuleSetConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.putRule">PutRule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.resetRegion">ResetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.resetRule">ResetRule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutRule` <a name="PutRule" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.putRule"></a>

```csharp
private void PutRule(IResolvable|MailmanagerRuleSetRule[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.putRule.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule">MailmanagerRuleSetRule</a>[]

---

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.resetRegion"></a>

```csharp
private void ResetRegion()
```

##### `ResetRule` <a name="ResetRule" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.resetRule"></a>

```csharp
private void ResetRule()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.resetTags"></a>

```csharp
private void ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a MailmanagerRuleSet resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Aws;

MailmanagerRuleSet.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Aws;

MailmanagerRuleSet.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Aws;

MailmanagerRuleSet.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Aws;

MailmanagerRuleSet.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a MailmanagerRuleSet resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the MailmanagerRuleSet to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing MailmanagerRuleSet that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the MailmanagerRuleSet to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.createdDate">CreatedDate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.lastModificationDate">LastModificationDate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.rule">Rule</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList">MailmanagerRuleSetRuleList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.tagsAll">TagsAll</a></code> | <code>Io.Cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.regionInput">RegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.ruleInput">RuleInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule">MailmanagerRuleSetRule</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.tagsInput">TagsInput</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.region">Region</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `CreatedDate`<sup>Required</sup> <a name="CreatedDate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.createdDate"></a>

```csharp
public string CreatedDate { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `LastModificationDate`<sup>Required</sup> <a name="LastModificationDate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.lastModificationDate"></a>

```csharp
public string LastModificationDate { get; }
```

- *Type:* string

---

##### `Rule`<sup>Required</sup> <a name="Rule" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.rule"></a>

```csharp
public MailmanagerRuleSetRuleList Rule { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList">MailmanagerRuleSetRuleList</a>

---

##### `TagsAll`<sup>Required</sup> <a name="TagsAll" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.tagsAll"></a>

```csharp
public StringMap TagsAll { get; }
```

- *Type:* Io.Cdktn.StringMap

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.regionInput"></a>

```csharp
public string RegionInput { get; }
```

- *Type:* string

---

##### `RuleInput`<sup>Optional</sup> <a name="RuleInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.ruleInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRule[] RuleInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule">MailmanagerRuleSetRule</a>[]

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.tagsInput"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> TagsInput { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.region"></a>

```csharp
public string Region { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSet.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### MailmanagerRuleSetConfig <a name="MailmanagerRuleSetConfig" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Name,
    string Region = null,
    IResolvable|MailmanagerRuleSetRule[] Rule = null,
    System.Collections.Generic.IDictionary<string, string> Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.name">Name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#name \| MailmanagerRuleSet#name}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.region">Region</a></code> | <code>string</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.rule">Rule</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule">MailmanagerRuleSetRule</a>[]</code> | rule block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#tags \| MailmanagerRuleSet#tags}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#name | MailmanagerRuleSet#name}.

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.region"></a>

```csharp
public string Region { get; set; }
```

- *Type:* string

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#region | MailmanagerRuleSet#region}

---

##### `Rule`<sup>Optional</sup> <a name="Rule" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.rule"></a>

```csharp
public IResolvable|MailmanagerRuleSetRule[] Rule { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule">MailmanagerRuleSetRule</a>[]

rule block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#rule | MailmanagerRuleSet#rule}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetConfig.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; set; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#tags | MailmanagerRuleSet#tags}.

---

### MailmanagerRuleSetRule <a name="MailmanagerRuleSetRule" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRule {
    IResolvable|MailmanagerRuleSetRuleAction[] Action = null,
    IResolvable|MailmanagerRuleSetRuleCondition[] Condition = null,
    string Name = null,
    IResolvable|MailmanagerRuleSetRuleUnless[] Unless = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule.property.action">Action</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction">MailmanagerRuleSetRuleAction</a>[]</code> | action block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule.property.condition">Condition</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition">MailmanagerRuleSetRuleCondition</a>[]</code> | condition block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule.property.name">Name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#name \| MailmanagerRuleSet#name}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule.property.unless">Unless</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless">MailmanagerRuleSetRuleUnless</a>[]</code> | unless block. |

---

##### `Action`<sup>Optional</sup> <a name="Action" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule.property.action"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleAction[] Action { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction">MailmanagerRuleSetRuleAction</a>[]

action block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action | MailmanagerRuleSet#action}

---

##### `Condition`<sup>Optional</sup> <a name="Condition" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule.property.condition"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleCondition[] Condition { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition">MailmanagerRuleSetRuleCondition</a>[]

condition block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#condition | MailmanagerRuleSet#condition}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#name | MailmanagerRuleSet#name}.

---

##### `Unless`<sup>Optional</sup> <a name="Unless" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule.property.unless"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnless[] Unless { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless">MailmanagerRuleSetRuleUnless</a>[]

unless block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#unless | MailmanagerRuleSet#unless}

---

### MailmanagerRuleSetRuleAction <a name="MailmanagerRuleSetRuleAction" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleAction {
    IResolvable|MailmanagerRuleSetRuleActionAddHeader[] AddHeader = null,
    IResolvable|MailmanagerRuleSetRuleActionArchive[] Archive = null,
    IResolvable|MailmanagerRuleSetRuleActionBounce[] Bounce = null,
    IResolvable|MailmanagerRuleSetRuleActionDeliverToMailbox[] DeliverToMailbox = null,
    IResolvable|MailmanagerRuleSetRuleActionDeliverToQBusiness[] DeliverToQBusiness = null,
    IResolvable|MailmanagerRuleSetRuleActionDrop[] Drop = null,
    IResolvable|MailmanagerRuleSetRuleActionInvokeLambda[] InvokeLambda = null,
    IResolvable|MailmanagerRuleSetRuleActionPublishToSns[] PublishToSns = null,
    IResolvable|MailmanagerRuleSetRuleActionRelay[] Relay = null,
    IResolvable|MailmanagerRuleSetRuleActionReplaceRecipient[] ReplaceRecipient = null,
    IResolvable|MailmanagerRuleSetRuleActionSend[] Send = null,
    IResolvable|MailmanagerRuleSetRuleActionWriteToS3[] WriteToS3 = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.addHeader">AddHeader</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader">MailmanagerRuleSetRuleActionAddHeader</a>[]</code> | add_header block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.archive">Archive</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive">MailmanagerRuleSetRuleActionArchive</a>[]</code> | archive block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.bounce">Bounce</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce">MailmanagerRuleSetRuleActionBounce</a>[]</code> | bounce block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.deliverToMailbox">DeliverToMailbox</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox">MailmanagerRuleSetRuleActionDeliverToMailbox</a>[]</code> | deliver_to_mailbox block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.deliverToQBusiness">DeliverToQBusiness</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness">MailmanagerRuleSetRuleActionDeliverToQBusiness</a>[]</code> | deliver_to_q_business block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.drop">Drop</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop">MailmanagerRuleSetRuleActionDrop</a>[]</code> | drop block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.invokeLambda">InvokeLambda</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda">MailmanagerRuleSetRuleActionInvokeLambda</a>[]</code> | invoke_lambda block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.publishToSns">PublishToSns</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns">MailmanagerRuleSetRuleActionPublishToSns</a>[]</code> | publish_to_sns block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.relay">Relay</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay">MailmanagerRuleSetRuleActionRelay</a>[]</code> | relay block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.replaceRecipient">ReplaceRecipient</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient">MailmanagerRuleSetRuleActionReplaceRecipient</a>[]</code> | replace_recipient block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.send">Send</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend">MailmanagerRuleSetRuleActionSend</a>[]</code> | send block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.writeToS3">WriteToS3</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3">MailmanagerRuleSetRuleActionWriteToS3</a>[]</code> | write_to_s3 block. |

---

##### `AddHeader`<sup>Optional</sup> <a name="AddHeader" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.addHeader"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionAddHeader[] AddHeader { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader">MailmanagerRuleSetRuleActionAddHeader</a>[]

add_header block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#add_header | MailmanagerRuleSet#add_header}

---

##### `Archive`<sup>Optional</sup> <a name="Archive" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.archive"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionArchive[] Archive { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive">MailmanagerRuleSetRuleActionArchive</a>[]

archive block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#archive | MailmanagerRuleSet#archive}

---

##### `Bounce`<sup>Optional</sup> <a name="Bounce" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.bounce"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionBounce[] Bounce { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce">MailmanagerRuleSetRuleActionBounce</a>[]

bounce block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#bounce | MailmanagerRuleSet#bounce}

---

##### `DeliverToMailbox`<sup>Optional</sup> <a name="DeliverToMailbox" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.deliverToMailbox"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDeliverToMailbox[] DeliverToMailbox { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox">MailmanagerRuleSetRuleActionDeliverToMailbox</a>[]

deliver_to_mailbox block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#deliver_to_mailbox | MailmanagerRuleSet#deliver_to_mailbox}

---

##### `DeliverToQBusiness`<sup>Optional</sup> <a name="DeliverToQBusiness" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.deliverToQBusiness"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDeliverToQBusiness[] DeliverToQBusiness { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness">MailmanagerRuleSetRuleActionDeliverToQBusiness</a>[]

deliver_to_q_business block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#deliver_to_q_business | MailmanagerRuleSet#deliver_to_q_business}

---

##### `Drop`<sup>Optional</sup> <a name="Drop" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.drop"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDrop[] Drop { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop">MailmanagerRuleSetRuleActionDrop</a>[]

drop block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#drop | MailmanagerRuleSet#drop}

---

##### `InvokeLambda`<sup>Optional</sup> <a name="InvokeLambda" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.invokeLambda"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionInvokeLambda[] InvokeLambda { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda">MailmanagerRuleSetRuleActionInvokeLambda</a>[]

invoke_lambda block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#invoke_lambda | MailmanagerRuleSet#invoke_lambda}

---

##### `PublishToSns`<sup>Optional</sup> <a name="PublishToSns" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.publishToSns"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionPublishToSns[] PublishToSns { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns">MailmanagerRuleSetRuleActionPublishToSns</a>[]

publish_to_sns block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#publish_to_sns | MailmanagerRuleSet#publish_to_sns}

---

##### `Relay`<sup>Optional</sup> <a name="Relay" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.relay"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionRelay[] Relay { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay">MailmanagerRuleSetRuleActionRelay</a>[]

relay block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#relay | MailmanagerRuleSet#relay}

---

##### `ReplaceRecipient`<sup>Optional</sup> <a name="ReplaceRecipient" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.replaceRecipient"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionReplaceRecipient[] ReplaceRecipient { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient">MailmanagerRuleSetRuleActionReplaceRecipient</a>[]

replace_recipient block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#replace_recipient | MailmanagerRuleSet#replace_recipient}

---

##### `Send`<sup>Optional</sup> <a name="Send" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.send"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionSend[] Send { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend">MailmanagerRuleSetRuleActionSend</a>[]

send block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#send | MailmanagerRuleSet#send}

---

##### `WriteToS3`<sup>Optional</sup> <a name="WriteToS3" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction.property.writeToS3"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionWriteToS3[] WriteToS3 { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3">MailmanagerRuleSetRuleActionWriteToS3</a>[]

write_to_s3 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#write_to_s3 | MailmanagerRuleSet#write_to_s3}

---

### MailmanagerRuleSetRuleActionAddHeader <a name="MailmanagerRuleSetRuleActionAddHeader" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionAddHeader {
    string HeaderName,
    string HeaderValue
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader.property.headerName">HeaderName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#header_name \| MailmanagerRuleSet#header_name}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader.property.headerValue">HeaderValue</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#header_value \| MailmanagerRuleSet#header_value}. |

---

##### `HeaderName`<sup>Required</sup> <a name="HeaderName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader.property.headerName"></a>

```csharp
public string HeaderName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#header_name | MailmanagerRuleSet#header_name}.

---

##### `HeaderValue`<sup>Required</sup> <a name="HeaderValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader.property.headerValue"></a>

```csharp
public string HeaderValue { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#header_value | MailmanagerRuleSet#header_value}.

---

### MailmanagerRuleSetRuleActionArchive <a name="MailmanagerRuleSetRuleActionArchive" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionArchive {
    string TargetArchive,
    string ActionFailurePolicy = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive.property.targetArchive">TargetArchive</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#target_archive \| MailmanagerRuleSet#target_archive}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy \| MailmanagerRuleSet#action_failure_policy}. |

---

##### `TargetArchive`<sup>Required</sup> <a name="TargetArchive" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive.property.targetArchive"></a>

```csharp
public string TargetArchive { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#target_archive | MailmanagerRuleSet#target_archive}.

---

##### `ActionFailurePolicy`<sup>Optional</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy | MailmanagerRuleSet#action_failure_policy}.

---

### MailmanagerRuleSetRuleActionBounce <a name="MailmanagerRuleSetRuleActionBounce" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionBounce {
    string DiagnosticMessage,
    string RoleArn,
    string Sender,
    string SmtpReplyCode,
    string StatusCode,
    string ActionFailurePolicy = null,
    string Message = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.diagnosticMessage">DiagnosticMessage</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#diagnostic_message \| MailmanagerRuleSet#diagnostic_message}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.roleArn">RoleArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn \| MailmanagerRuleSet#role_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.sender">Sender</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#sender \| MailmanagerRuleSet#sender}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.smtpReplyCode">SmtpReplyCode</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#smtp_reply_code \| MailmanagerRuleSet#smtp_reply_code}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.statusCode">StatusCode</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#status_code \| MailmanagerRuleSet#status_code}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy \| MailmanagerRuleSet#action_failure_policy}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.message">Message</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#message \| MailmanagerRuleSet#message}. |

---

##### `DiagnosticMessage`<sup>Required</sup> <a name="DiagnosticMessage" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.diagnosticMessage"></a>

```csharp
public string DiagnosticMessage { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#diagnostic_message | MailmanagerRuleSet#diagnostic_message}.

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn | MailmanagerRuleSet#role_arn}.

---

##### `Sender`<sup>Required</sup> <a name="Sender" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.sender"></a>

```csharp
public string Sender { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#sender | MailmanagerRuleSet#sender}.

---

##### `SmtpReplyCode`<sup>Required</sup> <a name="SmtpReplyCode" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.smtpReplyCode"></a>

```csharp
public string SmtpReplyCode { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#smtp_reply_code | MailmanagerRuleSet#smtp_reply_code}.

---

##### `StatusCode`<sup>Required</sup> <a name="StatusCode" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.statusCode"></a>

```csharp
public string StatusCode { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#status_code | MailmanagerRuleSet#status_code}.

---

##### `ActionFailurePolicy`<sup>Optional</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy | MailmanagerRuleSet#action_failure_policy}.

---

##### `Message`<sup>Optional</sup> <a name="Message" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce.property.message"></a>

```csharp
public string Message { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#message | MailmanagerRuleSet#message}.

---

### MailmanagerRuleSetRuleActionDeliverToMailbox <a name="MailmanagerRuleSetRuleActionDeliverToMailbox" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionDeliverToMailbox {
    string MailboxArn,
    string RoleArn,
    string ActionFailurePolicy = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox.property.mailboxArn">MailboxArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#mailbox_arn \| MailmanagerRuleSet#mailbox_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox.property.roleArn">RoleArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn \| MailmanagerRuleSet#role_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy \| MailmanagerRuleSet#action_failure_policy}. |

---

##### `MailboxArn`<sup>Required</sup> <a name="MailboxArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox.property.mailboxArn"></a>

```csharp
public string MailboxArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#mailbox_arn | MailmanagerRuleSet#mailbox_arn}.

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn | MailmanagerRuleSet#role_arn}.

---

##### `ActionFailurePolicy`<sup>Optional</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy | MailmanagerRuleSet#action_failure_policy}.

---

### MailmanagerRuleSetRuleActionDeliverToQBusiness <a name="MailmanagerRuleSetRuleActionDeliverToQBusiness" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionDeliverToQBusiness {
    string ApplicationId,
    string IndexId,
    string RoleArn,
    string ActionFailurePolicy = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness.property.applicationId">ApplicationId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#application_id \| MailmanagerRuleSet#application_id}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness.property.indexId">IndexId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#index_id \| MailmanagerRuleSet#index_id}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness.property.roleArn">RoleArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn \| MailmanagerRuleSet#role_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy \| MailmanagerRuleSet#action_failure_policy}. |

---

##### `ApplicationId`<sup>Required</sup> <a name="ApplicationId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness.property.applicationId"></a>

```csharp
public string ApplicationId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#application_id | MailmanagerRuleSet#application_id}.

---

##### `IndexId`<sup>Required</sup> <a name="IndexId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness.property.indexId"></a>

```csharp
public string IndexId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#index_id | MailmanagerRuleSet#index_id}.

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn | MailmanagerRuleSet#role_arn}.

---

##### `ActionFailurePolicy`<sup>Optional</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy | MailmanagerRuleSet#action_failure_policy}.

---

### MailmanagerRuleSetRuleActionDrop <a name="MailmanagerRuleSetRuleActionDrop" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionDrop {

};
```


### MailmanagerRuleSetRuleActionInvokeLambda <a name="MailmanagerRuleSetRuleActionInvokeLambda" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionInvokeLambda {
    string FunctionArn,
    string InvocationType,
    string RoleArn,
    string ActionFailurePolicy = null,
    double RetryTimeMinutes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.functionArn">FunctionArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#function_arn \| MailmanagerRuleSet#function_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.invocationType">InvocationType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#invocation_type \| MailmanagerRuleSet#invocation_type}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.roleArn">RoleArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn \| MailmanagerRuleSet#role_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy \| MailmanagerRuleSet#action_failure_policy}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.retryTimeMinutes">RetryTimeMinutes</a></code> | <code>double</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#retry_time_minutes \| MailmanagerRuleSet#retry_time_minutes}. |

---

##### `FunctionArn`<sup>Required</sup> <a name="FunctionArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.functionArn"></a>

```csharp
public string FunctionArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#function_arn | MailmanagerRuleSet#function_arn}.

---

##### `InvocationType`<sup>Required</sup> <a name="InvocationType" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.invocationType"></a>

```csharp
public string InvocationType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#invocation_type | MailmanagerRuleSet#invocation_type}.

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn | MailmanagerRuleSet#role_arn}.

---

##### `ActionFailurePolicy`<sup>Optional</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy | MailmanagerRuleSet#action_failure_policy}.

---

##### `RetryTimeMinutes`<sup>Optional</sup> <a name="RetryTimeMinutes" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda.property.retryTimeMinutes"></a>

```csharp
public double RetryTimeMinutes { get; set; }
```

- *Type:* double

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#retry_time_minutes | MailmanagerRuleSet#retry_time_minutes}.

---

### MailmanagerRuleSetRuleActionPublishToSns <a name="MailmanagerRuleSetRuleActionPublishToSns" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionPublishToSns {
    string RoleArn,
    string TopicArn,
    string ActionFailurePolicy = null,
    string Encoding = null,
    string PayloadType = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.roleArn">RoleArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn \| MailmanagerRuleSet#role_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.topicArn">TopicArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#topic_arn \| MailmanagerRuleSet#topic_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy \| MailmanagerRuleSet#action_failure_policy}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.encoding">Encoding</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#encoding \| MailmanagerRuleSet#encoding}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.payloadType">PayloadType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#payload_type \| MailmanagerRuleSet#payload_type}. |

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn | MailmanagerRuleSet#role_arn}.

---

##### `TopicArn`<sup>Required</sup> <a name="TopicArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.topicArn"></a>

```csharp
public string TopicArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#topic_arn | MailmanagerRuleSet#topic_arn}.

---

##### `ActionFailurePolicy`<sup>Optional</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy | MailmanagerRuleSet#action_failure_policy}.

---

##### `Encoding`<sup>Optional</sup> <a name="Encoding" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.encoding"></a>

```csharp
public string Encoding { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#encoding | MailmanagerRuleSet#encoding}.

---

##### `PayloadType`<sup>Optional</sup> <a name="PayloadType" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns.property.payloadType"></a>

```csharp
public string PayloadType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#payload_type | MailmanagerRuleSet#payload_type}.

---

### MailmanagerRuleSetRuleActionRelay <a name="MailmanagerRuleSetRuleActionRelay" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionRelay {
    string Relay,
    string ActionFailurePolicy = null,
    string MailFrom = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay.property.relay">Relay</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#relay \| MailmanagerRuleSet#relay}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy \| MailmanagerRuleSet#action_failure_policy}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay.property.mailFrom">MailFrom</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#mail_from \| MailmanagerRuleSet#mail_from}. |

---

##### `Relay`<sup>Required</sup> <a name="Relay" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay.property.relay"></a>

```csharp
public string Relay { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#relay | MailmanagerRuleSet#relay}.

---

##### `ActionFailurePolicy`<sup>Optional</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy | MailmanagerRuleSet#action_failure_policy}.

---

##### `MailFrom`<sup>Optional</sup> <a name="MailFrom" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay.property.mailFrom"></a>

```csharp
public string MailFrom { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#mail_from | MailmanagerRuleSet#mail_from}.

---

### MailmanagerRuleSetRuleActionReplaceRecipient <a name="MailmanagerRuleSetRuleActionReplaceRecipient" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionReplaceRecipient {
    string[] ReplaceWith = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient.property.replaceWith">ReplaceWith</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#replace_with \| MailmanagerRuleSet#replace_with}. |

---

##### `ReplaceWith`<sup>Optional</sup> <a name="ReplaceWith" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient.property.replaceWith"></a>

```csharp
public string[] ReplaceWith { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#replace_with | MailmanagerRuleSet#replace_with}.

---

### MailmanagerRuleSetRuleActionSend <a name="MailmanagerRuleSetRuleActionSend" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionSend {
    string RoleArn,
    string ActionFailurePolicy = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend.property.roleArn">RoleArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn \| MailmanagerRuleSet#role_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy \| MailmanagerRuleSet#action_failure_policy}. |

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn | MailmanagerRuleSet#role_arn}.

---

##### `ActionFailurePolicy`<sup>Optional</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy | MailmanagerRuleSet#action_failure_policy}.

---

### MailmanagerRuleSetRuleActionWriteToS3 <a name="MailmanagerRuleSetRuleActionWriteToS3" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionWriteToS3 {
    string RoleArn,
    string S3Bucket,
    string ActionFailurePolicy = null,
    string S3Prefix = null,
    string S3SseKmsKeyId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.roleArn">RoleArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn \| MailmanagerRuleSet#role_arn}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.s3Bucket">S3Bucket</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#s3_bucket \| MailmanagerRuleSet#s3_bucket}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy \| MailmanagerRuleSet#action_failure_policy}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.s3Prefix">S3Prefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#s3_prefix \| MailmanagerRuleSet#s3_prefix}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.s3SseKmsKeyId">S3SseKmsKeyId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#s3_sse_kms_key_id \| MailmanagerRuleSet#s3_sse_kms_key_id}. |

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#role_arn | MailmanagerRuleSet#role_arn}.

---

##### `S3Bucket`<sup>Required</sup> <a name="S3Bucket" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.s3Bucket"></a>

```csharp
public string S3Bucket { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#s3_bucket | MailmanagerRuleSet#s3_bucket}.

---

##### `ActionFailurePolicy`<sup>Optional</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#action_failure_policy | MailmanagerRuleSet#action_failure_policy}.

---

##### `S3Prefix`<sup>Optional</sup> <a name="S3Prefix" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.s3Prefix"></a>

```csharp
public string S3Prefix { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#s3_prefix | MailmanagerRuleSet#s3_prefix}.

---

##### `S3SseKmsKeyId`<sup>Optional</sup> <a name="S3SseKmsKeyId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3.property.s3SseKmsKeyId"></a>

```csharp
public string S3SseKmsKeyId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#s3_sse_kms_key_id | MailmanagerRuleSet#s3_sse_kms_key_id}.

---

### MailmanagerRuleSetRuleCondition <a name="MailmanagerRuleSetRuleCondition" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleCondition {
    IResolvable|MailmanagerRuleSetRuleConditionBooleanExpression[] BooleanExpression = null,
    IResolvable|MailmanagerRuleSetRuleConditionDmarcExpression[] DmarcExpression = null,
    IResolvable|MailmanagerRuleSetRuleConditionIpExpression[] IpExpression = null,
    IResolvable|MailmanagerRuleSetRuleConditionNumberExpression[] NumberExpression = null,
    IResolvable|MailmanagerRuleSetRuleConditionStringExpression[] StringExpression = null,
    IResolvable|MailmanagerRuleSetRuleConditionVerdictExpression[] VerdictExpression = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.booleanExpression">BooleanExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpression">MailmanagerRuleSetRuleConditionBooleanExpression</a>[]</code> | boolean_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.dmarcExpression">DmarcExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionDmarcExpression">MailmanagerRuleSetRuleConditionDmarcExpression</a>[]</code> | dmarc_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.ipExpression">IpExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression">MailmanagerRuleSetRuleConditionIpExpression</a>[]</code> | ip_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.numberExpression">NumberExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression">MailmanagerRuleSetRuleConditionNumberExpression</a>[]</code> | number_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.stringExpression">StringExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression">MailmanagerRuleSetRuleConditionStringExpression</a>[]</code> | string_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.verdictExpression">VerdictExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression">MailmanagerRuleSetRuleConditionVerdictExpression</a>[]</code> | verdict_expression block. |

---

##### `BooleanExpression`<sup>Optional</sup> <a name="BooleanExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.booleanExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionBooleanExpression[] BooleanExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpression">MailmanagerRuleSetRuleConditionBooleanExpression</a>[]

boolean_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#boolean_expression | MailmanagerRuleSet#boolean_expression}

---

##### `DmarcExpression`<sup>Optional</sup> <a name="DmarcExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.dmarcExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionDmarcExpression[] DmarcExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionDmarcExpression">MailmanagerRuleSetRuleConditionDmarcExpression</a>[]

dmarc_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#dmarc_expression | MailmanagerRuleSet#dmarc_expression}

---

##### `IpExpression`<sup>Optional</sup> <a name="IpExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.ipExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionIpExpression[] IpExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression">MailmanagerRuleSetRuleConditionIpExpression</a>[]

ip_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#ip_expression | MailmanagerRuleSet#ip_expression}

---

##### `NumberExpression`<sup>Optional</sup> <a name="NumberExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.numberExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionNumberExpression[] NumberExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression">MailmanagerRuleSetRuleConditionNumberExpression</a>[]

number_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#number_expression | MailmanagerRuleSet#number_expression}

---

##### `StringExpression`<sup>Optional</sup> <a name="StringExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.stringExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionStringExpression[] StringExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression">MailmanagerRuleSetRuleConditionStringExpression</a>[]

string_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#string_expression | MailmanagerRuleSet#string_expression}

---

##### `VerdictExpression`<sup>Optional</sup> <a name="VerdictExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition.property.verdictExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionVerdictExpression[] VerdictExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression">MailmanagerRuleSetRuleConditionVerdictExpression</a>[]

verdict_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#verdict_expression | MailmanagerRuleSet#verdict_expression}

---

### MailmanagerRuleSetRuleConditionBooleanExpression <a name="MailmanagerRuleSetRuleConditionBooleanExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionBooleanExpression {
    string Operator,
    IResolvable|MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate">MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate">MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate <a name="MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate {
    IResolvable|MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis[] Analysis = null,
    string Attribute = null,
    IResolvable|MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct[] IsInAddressList = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate.property.analysis">Analysis</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis">MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis</a>[]</code> | analysis block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate.property.isInAddressList">IsInAddressList</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct</a>[]</code> | is_in_address_list block. |

---

##### `Analysis`<sup>Optional</sup> <a name="Analysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate.property.analysis"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis[] Analysis { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis">MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis</a>[]

analysis block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analysis | MailmanagerRuleSet#analysis}

---

##### `Attribute`<sup>Optional</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

##### `IsInAddressList`<sup>Optional</sup> <a name="IsInAddressList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluate.property.isInAddressList"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct[] IsInAddressList { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct</a>[]

is_in_address_list block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#is_in_address_list | MailmanagerRuleSet#is_in_address_list}

---

### MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis <a name="MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis {
    string Analyzer,
    string ResultField
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis.property.analyzer">Analyzer</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer \| MailmanagerRuleSet#analyzer}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis.property.resultField">ResultField</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field \| MailmanagerRuleSet#result_field}. |

---

##### `Analyzer`<sup>Required</sup> <a name="Analyzer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis.property.analyzer"></a>

```csharp
public string Analyzer { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer | MailmanagerRuleSet#analyzer}.

---

##### `ResultField`<sup>Required</sup> <a name="ResultField" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateAnalysis.property.resultField"></a>

```csharp
public string ResultField { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field | MailmanagerRuleSet#result_field}.

---

### MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct <a name="MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct {
    string[] AddressLists,
    string Attribute
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct.property.addressLists">AddressLists</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#address_lists \| MailmanagerRuleSet#address_lists}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |

---

##### `AddressLists`<sup>Required</sup> <a name="AddressLists" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct.property.addressLists"></a>

```csharp
public string[] AddressLists { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#address_lists | MailmanagerRuleSet#address_lists}.

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionBooleanExpressionEvaluateIsInAddressListStruct.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

### MailmanagerRuleSetRuleConditionDmarcExpression <a name="MailmanagerRuleSetRuleConditionDmarcExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionDmarcExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionDmarcExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionDmarcExpression {
    string Operator,
    string[] Values
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionDmarcExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionDmarcExpression.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values \| MailmanagerRuleSet#values}. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionDmarcExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionDmarcExpression.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values | MailmanagerRuleSet#values}.

---

### MailmanagerRuleSetRuleConditionIpExpression <a name="MailmanagerRuleSetRuleConditionIpExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionIpExpression {
    string Operator,
    string[] Values,
    IResolvable|MailmanagerRuleSetRuleConditionIpExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values \| MailmanagerRuleSet#values}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpressionEvaluate">MailmanagerRuleSetRuleConditionIpExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values | MailmanagerRuleSet#values}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionIpExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpressionEvaluate">MailmanagerRuleSetRuleConditionIpExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleConditionIpExpressionEvaluate <a name="MailmanagerRuleSetRuleConditionIpExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionIpExpressionEvaluate {
    string Attribute
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionIpExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

### MailmanagerRuleSetRuleConditionNumberExpression <a name="MailmanagerRuleSetRuleConditionNumberExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionNumberExpression {
    string Operator,
    double Value,
    IResolvable|MailmanagerRuleSetRuleConditionNumberExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression.property.value">Value</a></code> | <code>double</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#value \| MailmanagerRuleSet#value}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpressionEvaluate">MailmanagerRuleSetRuleConditionNumberExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#value | MailmanagerRuleSet#value}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionNumberExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpressionEvaluate">MailmanagerRuleSetRuleConditionNumberExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleConditionNumberExpressionEvaluate <a name="MailmanagerRuleSetRuleConditionNumberExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionNumberExpressionEvaluate {
    string Attribute
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionNumberExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

### MailmanagerRuleSetRuleConditionStringExpression <a name="MailmanagerRuleSetRuleConditionStringExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionStringExpression {
    string Operator,
    string[] Values,
    IResolvable|MailmanagerRuleSetRuleConditionStringExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values \| MailmanagerRuleSet#values}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate">MailmanagerRuleSetRuleConditionStringExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values | MailmanagerRuleSet#values}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionStringExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate">MailmanagerRuleSetRuleConditionStringExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleConditionStringExpressionEvaluate <a name="MailmanagerRuleSetRuleConditionStringExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionStringExpressionEvaluate {
    IResolvable|MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis[] Analysis = null,
    string Attribute = null,
    string ClientCertificateAttribute = null,
    string MimeHeaderAttribute = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate.property.analysis">Analysis</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis</a>[]</code> | analysis block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate.property.clientCertificateAttribute">ClientCertificateAttribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#client_certificate_attribute \| MailmanagerRuleSet#client_certificate_attribute}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate.property.mimeHeaderAttribute">MimeHeaderAttribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#mime_header_attribute \| MailmanagerRuleSet#mime_header_attribute}. |

---

##### `Analysis`<sup>Optional</sup> <a name="Analysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate.property.analysis"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis[] Analysis { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis</a>[]

analysis block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analysis | MailmanagerRuleSet#analysis}

---

##### `Attribute`<sup>Optional</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

##### `ClientCertificateAttribute`<sup>Optional</sup> <a name="ClientCertificateAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate.property.clientCertificateAttribute"></a>

```csharp
public string ClientCertificateAttribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#client_certificate_attribute | MailmanagerRuleSet#client_certificate_attribute}.

---

##### `MimeHeaderAttribute`<sup>Optional</sup> <a name="MimeHeaderAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluate.property.mimeHeaderAttribute"></a>

```csharp
public string MimeHeaderAttribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#mime_header_attribute | MailmanagerRuleSet#mime_header_attribute}.

---

### MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis <a name="MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis {
    string Analyzer,
    string ResultField
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis.property.analyzer">Analyzer</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer \| MailmanagerRuleSet#analyzer}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis.property.resultField">ResultField</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field \| MailmanagerRuleSet#result_field}. |

---

##### `Analyzer`<sup>Required</sup> <a name="Analyzer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis.property.analyzer"></a>

```csharp
public string Analyzer { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer | MailmanagerRuleSet#analyzer}.

---

##### `ResultField`<sup>Required</sup> <a name="ResultField" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionStringExpressionEvaluateAnalysis.property.resultField"></a>

```csharp
public string ResultField { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field | MailmanagerRuleSet#result_field}.

---

### MailmanagerRuleSetRuleConditionVerdictExpression <a name="MailmanagerRuleSetRuleConditionVerdictExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionVerdictExpression {
    string Operator,
    string[] Values,
    IResolvable|MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values \| MailmanagerRuleSet#values}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate">MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values | MailmanagerRuleSet#values}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate">MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate <a name="MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate {
    IResolvable|MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis[] Analysis = null,
    string Attribute = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate.property.analysis">Analysis</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis">MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis</a>[]</code> | analysis block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |

---

##### `Analysis`<sup>Optional</sup> <a name="Analysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate.property.analysis"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis[] Analysis { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis">MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis</a>[]

analysis block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analysis | MailmanagerRuleSet#analysis}

---

##### `Attribute`<sup>Optional</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

### MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis <a name="MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis {
    string Analyzer,
    string ResultField
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis.property.analyzer">Analyzer</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer \| MailmanagerRuleSet#analyzer}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis.property.resultField">ResultField</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field \| MailmanagerRuleSet#result_field}. |

---

##### `Analyzer`<sup>Required</sup> <a name="Analyzer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis.property.analyzer"></a>

```csharp
public string Analyzer { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer | MailmanagerRuleSet#analyzer}.

---

##### `ResultField`<sup>Required</sup> <a name="ResultField" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleConditionVerdictExpressionEvaluateAnalysis.property.resultField"></a>

```csharp
public string ResultField { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field | MailmanagerRuleSet#result_field}.

---

### MailmanagerRuleSetRuleUnless <a name="MailmanagerRuleSetRuleUnless" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnless {
    IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpression[] BooleanExpression = null,
    IResolvable|MailmanagerRuleSetRuleUnlessDmarcExpression[] DmarcExpression = null,
    IResolvable|MailmanagerRuleSetRuleUnlessIpExpression[] IpExpression = null,
    IResolvable|MailmanagerRuleSetRuleUnlessNumberExpression[] NumberExpression = null,
    IResolvable|MailmanagerRuleSetRuleUnlessStringExpression[] StringExpression = null,
    IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpression[] VerdictExpression = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.booleanExpression">BooleanExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression">MailmanagerRuleSetRuleUnlessBooleanExpression</a>[]</code> | boolean_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.dmarcExpression">DmarcExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression">MailmanagerRuleSetRuleUnlessDmarcExpression</a>[]</code> | dmarc_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.ipExpression">IpExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression">MailmanagerRuleSetRuleUnlessIpExpression</a>[]</code> | ip_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.numberExpression">NumberExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression">MailmanagerRuleSetRuleUnlessNumberExpression</a>[]</code> | number_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.stringExpression">StringExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression">MailmanagerRuleSetRuleUnlessStringExpression</a>[]</code> | string_expression block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.verdictExpression">VerdictExpression</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression">MailmanagerRuleSetRuleUnlessVerdictExpression</a>[]</code> | verdict_expression block. |

---

##### `BooleanExpression`<sup>Optional</sup> <a name="BooleanExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.booleanExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpression[] BooleanExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression">MailmanagerRuleSetRuleUnlessBooleanExpression</a>[]

boolean_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#boolean_expression | MailmanagerRuleSet#boolean_expression}

---

##### `DmarcExpression`<sup>Optional</sup> <a name="DmarcExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.dmarcExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessDmarcExpression[] DmarcExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression">MailmanagerRuleSetRuleUnlessDmarcExpression</a>[]

dmarc_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#dmarc_expression | MailmanagerRuleSet#dmarc_expression}

---

##### `IpExpression`<sup>Optional</sup> <a name="IpExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.ipExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessIpExpression[] IpExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression">MailmanagerRuleSetRuleUnlessIpExpression</a>[]

ip_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#ip_expression | MailmanagerRuleSet#ip_expression}

---

##### `NumberExpression`<sup>Optional</sup> <a name="NumberExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.numberExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessNumberExpression[] NumberExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression">MailmanagerRuleSetRuleUnlessNumberExpression</a>[]

number_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#number_expression | MailmanagerRuleSet#number_expression}

---

##### `StringExpression`<sup>Optional</sup> <a name="StringExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.stringExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpression[] StringExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression">MailmanagerRuleSetRuleUnlessStringExpression</a>[]

string_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#string_expression | MailmanagerRuleSet#string_expression}

---

##### `VerdictExpression`<sup>Optional</sup> <a name="VerdictExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless.property.verdictExpression"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpression[] VerdictExpression { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression">MailmanagerRuleSetRuleUnlessVerdictExpression</a>[]

verdict_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#verdict_expression | MailmanagerRuleSet#verdict_expression}

---

### MailmanagerRuleSetRuleUnlessBooleanExpression <a name="MailmanagerRuleSetRuleUnlessBooleanExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpression {
    string Operator,
    IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate <a name="MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate {
    IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis[] Analysis = null,
    string Attribute = null,
    IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct[] IsInAddressList = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate.property.analysis">Analysis</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis</a>[]</code> | analysis block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate.property.isInAddressList">IsInAddressList</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct</a>[]</code> | is_in_address_list block. |

---

##### `Analysis`<sup>Optional</sup> <a name="Analysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate.property.analysis"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis[] Analysis { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis</a>[]

analysis block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analysis | MailmanagerRuleSet#analysis}

---

##### `Attribute`<sup>Optional</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

##### `IsInAddressList`<sup>Optional</sup> <a name="IsInAddressList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate.property.isInAddressList"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct[] IsInAddressList { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct</a>[]

is_in_address_list block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#is_in_address_list | MailmanagerRuleSet#is_in_address_list}

---

### MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis <a name="MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis {
    string Analyzer,
    string ResultField
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis.property.analyzer">Analyzer</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer \| MailmanagerRuleSet#analyzer}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis.property.resultField">ResultField</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field \| MailmanagerRuleSet#result_field}. |

---

##### `Analyzer`<sup>Required</sup> <a name="Analyzer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis.property.analyzer"></a>

```csharp
public string Analyzer { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer | MailmanagerRuleSet#analyzer}.

---

##### `ResultField`<sup>Required</sup> <a name="ResultField" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis.property.resultField"></a>

```csharp
public string ResultField { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field | MailmanagerRuleSet#result_field}.

---

### MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct <a name="MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct {
    string[] AddressLists,
    string Attribute
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct.property.addressLists">AddressLists</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#address_lists \| MailmanagerRuleSet#address_lists}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |

---

##### `AddressLists`<sup>Required</sup> <a name="AddressLists" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct.property.addressLists"></a>

```csharp
public string[] AddressLists { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#address_lists | MailmanagerRuleSet#address_lists}.

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

### MailmanagerRuleSetRuleUnlessDmarcExpression <a name="MailmanagerRuleSetRuleUnlessDmarcExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessDmarcExpression {
    string Operator,
    string[] Values
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values \| MailmanagerRuleSet#values}. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values | MailmanagerRuleSet#values}.

---

### MailmanagerRuleSetRuleUnlessIpExpression <a name="MailmanagerRuleSetRuleUnlessIpExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessIpExpression {
    string Operator,
    string[] Values,
    IResolvable|MailmanagerRuleSetRuleUnlessIpExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values \| MailmanagerRuleSet#values}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate">MailmanagerRuleSetRuleUnlessIpExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values | MailmanagerRuleSet#values}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessIpExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate">MailmanagerRuleSetRuleUnlessIpExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleUnlessIpExpressionEvaluate <a name="MailmanagerRuleSetRuleUnlessIpExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessIpExpressionEvaluate {
    string Attribute
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

### MailmanagerRuleSetRuleUnlessNumberExpression <a name="MailmanagerRuleSetRuleUnlessNumberExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessNumberExpression {
    string Operator,
    double Value,
    IResolvable|MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression.property.value">Value</a></code> | <code>double</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#value \| MailmanagerRuleSet#value}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate">MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression.property.value"></a>

```csharp
public double Value { get; set; }
```

- *Type:* double

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#value | MailmanagerRuleSet#value}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate">MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate <a name="MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate {
    string Attribute
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

### MailmanagerRuleSetRuleUnlessStringExpression <a name="MailmanagerRuleSetRuleUnlessStringExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessStringExpression {
    string Operator,
    string[] Values,
    IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values \| MailmanagerRuleSet#values}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate">MailmanagerRuleSetRuleUnlessStringExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values | MailmanagerRuleSet#values}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate">MailmanagerRuleSetRuleUnlessStringExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleUnlessStringExpressionEvaluate <a name="MailmanagerRuleSetRuleUnlessStringExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessStringExpressionEvaluate {
    IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis[] Analysis = null,
    string Attribute = null,
    string ClientCertificateAttribute = null,
    string MimeHeaderAttribute = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate.property.analysis">Analysis</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis</a>[]</code> | analysis block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate.property.clientCertificateAttribute">ClientCertificateAttribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#client_certificate_attribute \| MailmanagerRuleSet#client_certificate_attribute}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate.property.mimeHeaderAttribute">MimeHeaderAttribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#mime_header_attribute \| MailmanagerRuleSet#mime_header_attribute}. |

---

##### `Analysis`<sup>Optional</sup> <a name="Analysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate.property.analysis"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis[] Analysis { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis</a>[]

analysis block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analysis | MailmanagerRuleSet#analysis}

---

##### `Attribute`<sup>Optional</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

##### `ClientCertificateAttribute`<sup>Optional</sup> <a name="ClientCertificateAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate.property.clientCertificateAttribute"></a>

```csharp
public string ClientCertificateAttribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#client_certificate_attribute | MailmanagerRuleSet#client_certificate_attribute}.

---

##### `MimeHeaderAttribute`<sup>Optional</sup> <a name="MimeHeaderAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate.property.mimeHeaderAttribute"></a>

```csharp
public string MimeHeaderAttribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#mime_header_attribute | MailmanagerRuleSet#mime_header_attribute}.

---

### MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis <a name="MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis {
    string Analyzer,
    string ResultField
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis.property.analyzer">Analyzer</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer \| MailmanagerRuleSet#analyzer}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis.property.resultField">ResultField</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field \| MailmanagerRuleSet#result_field}. |

---

##### `Analyzer`<sup>Required</sup> <a name="Analyzer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis.property.analyzer"></a>

```csharp
public string Analyzer { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer | MailmanagerRuleSet#analyzer}.

---

##### `ResultField`<sup>Required</sup> <a name="ResultField" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis.property.resultField"></a>

```csharp
public string ResultField { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field | MailmanagerRuleSet#result_field}.

---

### MailmanagerRuleSetRuleUnlessVerdictExpression <a name="MailmanagerRuleSetRuleUnlessVerdictExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessVerdictExpression {
    string Operator,
    string[] Values,
    IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate[] Evaluate = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression.property.operator">Operator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator \| MailmanagerRuleSet#operator}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values \| MailmanagerRuleSet#values}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression.property.evaluate">Evaluate</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate</a>[]</code> | evaluate block. |

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression.property.operator"></a>

```csharp
public string Operator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#operator | MailmanagerRuleSet#operator}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#values | MailmanagerRuleSet#values}.

---

##### `Evaluate`<sup>Optional</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression.property.evaluate"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate[] Evaluate { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate</a>[]

evaluate block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#evaluate | MailmanagerRuleSet#evaluate}

---

### MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate <a name="MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate {
    IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis[] Analysis = null,
    string Attribute = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate.property.analysis">Analysis</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis</a>[]</code> | analysis block. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate.property.attribute">Attribute</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute \| MailmanagerRuleSet#attribute}. |

---

##### `Analysis`<sup>Optional</sup> <a name="Analysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate.property.analysis"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis[] Analysis { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis</a>[]

analysis block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analysis | MailmanagerRuleSet#analysis}

---

##### `Attribute`<sup>Optional</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate.property.attribute"></a>

```csharp
public string Attribute { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#attribute | MailmanagerRuleSet#attribute}.

---

### MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis <a name="MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis {
    string Analyzer,
    string ResultField
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis.property.analyzer">Analyzer</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer \| MailmanagerRuleSet#analyzer}. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis.property.resultField">ResultField</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field \| MailmanagerRuleSet#result_field}. |

---

##### `Analyzer`<sup>Required</sup> <a name="Analyzer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis.property.analyzer"></a>

```csharp
public string Analyzer { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#analyzer | MailmanagerRuleSet#analyzer}.

---

##### `ResultField`<sup>Required</sup> <a name="ResultField" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis.property.resultField"></a>

```csharp
public string ResultField { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/mailmanager_rule_set#result_field | MailmanagerRuleSet#result_field}.

---

## Classes <a name="Classes" id="Classes"></a>

### MailmanagerRuleSetRuleActionAddHeaderList <a name="MailmanagerRuleSetRuleActionAddHeaderList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionAddHeaderList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionAddHeaderOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader">MailmanagerRuleSetRuleActionAddHeader</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionAddHeader[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader">MailmanagerRuleSetRuleActionAddHeader</a>[]

---


### MailmanagerRuleSetRuleActionAddHeaderOutputReference <a name="MailmanagerRuleSetRuleActionAddHeaderOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionAddHeaderOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.headerNameInput">HeaderNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.headerValueInput">HeaderValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.headerName">HeaderName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.headerValue">HeaderValue</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader">MailmanagerRuleSetRuleActionAddHeader</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `HeaderNameInput`<sup>Optional</sup> <a name="HeaderNameInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.headerNameInput"></a>

```csharp
public string HeaderNameInput { get; }
```

- *Type:* string

---

##### `HeaderValueInput`<sup>Optional</sup> <a name="HeaderValueInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.headerValueInput"></a>

```csharp
public string HeaderValueInput { get; }
```

- *Type:* string

---

##### `HeaderName`<sup>Required</sup> <a name="HeaderName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.headerName"></a>

```csharp
public string HeaderName { get; }
```

- *Type:* string

---

##### `HeaderValue`<sup>Required</sup> <a name="HeaderValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.headerValue"></a>

```csharp
public string HeaderValue { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionAddHeader InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader">MailmanagerRuleSetRuleActionAddHeader</a>

---


### MailmanagerRuleSetRuleActionArchiveList <a name="MailmanagerRuleSetRuleActionArchiveList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionArchiveList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionArchiveOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive">MailmanagerRuleSetRuleActionArchive</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionArchive[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive">MailmanagerRuleSetRuleActionArchive</a>[]

---


### MailmanagerRuleSetRuleActionArchiveOutputReference <a name="MailmanagerRuleSetRuleActionArchiveOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionArchiveOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.resetActionFailurePolicy">ResetActionFailurePolicy</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetActionFailurePolicy` <a name="ResetActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.resetActionFailurePolicy"></a>

```csharp
private void ResetActionFailurePolicy()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.actionFailurePolicyInput">ActionFailurePolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.targetArchiveInput">TargetArchiveInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.targetArchive">TargetArchive</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive">MailmanagerRuleSetRuleActionArchive</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionFailurePolicyInput`<sup>Optional</sup> <a name="ActionFailurePolicyInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.actionFailurePolicyInput"></a>

```csharp
public string ActionFailurePolicyInput { get; }
```

- *Type:* string

---

##### `TargetArchiveInput`<sup>Optional</sup> <a name="TargetArchiveInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.targetArchiveInput"></a>

```csharp
public string TargetArchiveInput { get; }
```

- *Type:* string

---

##### `ActionFailurePolicy`<sup>Required</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; }
```

- *Type:* string

---

##### `TargetArchive`<sup>Required</sup> <a name="TargetArchive" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.targetArchive"></a>

```csharp
public string TargetArchive { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionArchive InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive">MailmanagerRuleSetRuleActionArchive</a>

---


### MailmanagerRuleSetRuleActionBounceList <a name="MailmanagerRuleSetRuleActionBounceList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionBounceList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionBounceOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce">MailmanagerRuleSetRuleActionBounce</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionBounce[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce">MailmanagerRuleSetRuleActionBounce</a>[]

---


### MailmanagerRuleSetRuleActionBounceOutputReference <a name="MailmanagerRuleSetRuleActionBounceOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionBounceOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.resetActionFailurePolicy">ResetActionFailurePolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.resetMessage">ResetMessage</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetActionFailurePolicy` <a name="ResetActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.resetActionFailurePolicy"></a>

```csharp
private void ResetActionFailurePolicy()
```

##### `ResetMessage` <a name="ResetMessage" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.resetMessage"></a>

```csharp
private void ResetMessage()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.actionFailurePolicyInput">ActionFailurePolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.diagnosticMessageInput">DiagnosticMessageInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.messageInput">MessageInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.senderInput">SenderInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.smtpReplyCodeInput">SmtpReplyCodeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.statusCodeInput">StatusCodeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.diagnosticMessage">DiagnosticMessage</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.sender">Sender</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.smtpReplyCode">SmtpReplyCode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.statusCode">StatusCode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce">MailmanagerRuleSetRuleActionBounce</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionFailurePolicyInput`<sup>Optional</sup> <a name="ActionFailurePolicyInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.actionFailurePolicyInput"></a>

```csharp
public string ActionFailurePolicyInput { get; }
```

- *Type:* string

---

##### `DiagnosticMessageInput`<sup>Optional</sup> <a name="DiagnosticMessageInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.diagnosticMessageInput"></a>

```csharp
public string DiagnosticMessageInput { get; }
```

- *Type:* string

---

##### `MessageInput`<sup>Optional</sup> <a name="MessageInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.messageInput"></a>

```csharp
public string MessageInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `SenderInput`<sup>Optional</sup> <a name="SenderInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.senderInput"></a>

```csharp
public string SenderInput { get; }
```

- *Type:* string

---

##### `SmtpReplyCodeInput`<sup>Optional</sup> <a name="SmtpReplyCodeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.smtpReplyCodeInput"></a>

```csharp
public string SmtpReplyCodeInput { get; }
```

- *Type:* string

---

##### `StatusCodeInput`<sup>Optional</sup> <a name="StatusCodeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.statusCodeInput"></a>

```csharp
public string StatusCodeInput { get; }
```

- *Type:* string

---

##### `ActionFailurePolicy`<sup>Required</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; }
```

- *Type:* string

---

##### `DiagnosticMessage`<sup>Required</sup> <a name="DiagnosticMessage" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.diagnosticMessage"></a>

```csharp
public string DiagnosticMessage { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `Sender`<sup>Required</sup> <a name="Sender" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.sender"></a>

```csharp
public string Sender { get; }
```

- *Type:* string

---

##### `SmtpReplyCode`<sup>Required</sup> <a name="SmtpReplyCode" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.smtpReplyCode"></a>

```csharp
public string SmtpReplyCode { get; }
```

- *Type:* string

---

##### `StatusCode`<sup>Required</sup> <a name="StatusCode" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.statusCode"></a>

```csharp
public string StatusCode { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionBounce InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce">MailmanagerRuleSetRuleActionBounce</a>

---


### MailmanagerRuleSetRuleActionDeliverToMailboxList <a name="MailmanagerRuleSetRuleActionDeliverToMailboxList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionDeliverToMailboxList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox">MailmanagerRuleSetRuleActionDeliverToMailbox</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDeliverToMailbox[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox">MailmanagerRuleSetRuleActionDeliverToMailbox</a>[]

---


### MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference <a name="MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.resetActionFailurePolicy">ResetActionFailurePolicy</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetActionFailurePolicy` <a name="ResetActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.resetActionFailurePolicy"></a>

```csharp
private void ResetActionFailurePolicy()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.actionFailurePolicyInput">ActionFailurePolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.mailboxArnInput">MailboxArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.mailboxArn">MailboxArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox">MailmanagerRuleSetRuleActionDeliverToMailbox</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionFailurePolicyInput`<sup>Optional</sup> <a name="ActionFailurePolicyInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.actionFailurePolicyInput"></a>

```csharp
public string ActionFailurePolicyInput { get; }
```

- *Type:* string

---

##### `MailboxArnInput`<sup>Optional</sup> <a name="MailboxArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.mailboxArnInput"></a>

```csharp
public string MailboxArnInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `ActionFailurePolicy`<sup>Required</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; }
```

- *Type:* string

---

##### `MailboxArn`<sup>Required</sup> <a name="MailboxArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.mailboxArn"></a>

```csharp
public string MailboxArn { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDeliverToMailbox InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox">MailmanagerRuleSetRuleActionDeliverToMailbox</a>

---


### MailmanagerRuleSetRuleActionDeliverToQBusinessList <a name="MailmanagerRuleSetRuleActionDeliverToQBusinessList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionDeliverToQBusinessList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness">MailmanagerRuleSetRuleActionDeliverToQBusiness</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDeliverToQBusiness[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness">MailmanagerRuleSetRuleActionDeliverToQBusiness</a>[]

---


### MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference <a name="MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.resetActionFailurePolicy">ResetActionFailurePolicy</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetActionFailurePolicy` <a name="ResetActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.resetActionFailurePolicy"></a>

```csharp
private void ResetActionFailurePolicy()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.actionFailurePolicyInput">ActionFailurePolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.applicationIdInput">ApplicationIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.indexIdInput">IndexIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.applicationId">ApplicationId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.indexId">IndexId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness">MailmanagerRuleSetRuleActionDeliverToQBusiness</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionFailurePolicyInput`<sup>Optional</sup> <a name="ActionFailurePolicyInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.actionFailurePolicyInput"></a>

```csharp
public string ActionFailurePolicyInput { get; }
```

- *Type:* string

---

##### `ApplicationIdInput`<sup>Optional</sup> <a name="ApplicationIdInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.applicationIdInput"></a>

```csharp
public string ApplicationIdInput { get; }
```

- *Type:* string

---

##### `IndexIdInput`<sup>Optional</sup> <a name="IndexIdInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.indexIdInput"></a>

```csharp
public string IndexIdInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `ActionFailurePolicy`<sup>Required</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; }
```

- *Type:* string

---

##### `ApplicationId`<sup>Required</sup> <a name="ApplicationId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.applicationId"></a>

```csharp
public string ApplicationId { get; }
```

- *Type:* string

---

##### `IndexId`<sup>Required</sup> <a name="IndexId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.indexId"></a>

```csharp
public string IndexId { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDeliverToQBusiness InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness">MailmanagerRuleSetRuleActionDeliverToQBusiness</a>

---


### MailmanagerRuleSetRuleActionDropList <a name="MailmanagerRuleSetRuleActionDropList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionDropList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionDropOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop">MailmanagerRuleSetRuleActionDrop</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDrop[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop">MailmanagerRuleSetRuleActionDrop</a>[]

---


### MailmanagerRuleSetRuleActionDropOutputReference <a name="MailmanagerRuleSetRuleActionDropOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionDropOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop">MailmanagerRuleSetRuleActionDrop</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDrop InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop">MailmanagerRuleSetRuleActionDrop</a>

---


### MailmanagerRuleSetRuleActionInvokeLambdaList <a name="MailmanagerRuleSetRuleActionInvokeLambdaList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionInvokeLambdaList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionInvokeLambdaOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda">MailmanagerRuleSetRuleActionInvokeLambda</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionInvokeLambda[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda">MailmanagerRuleSetRuleActionInvokeLambda</a>[]

---


### MailmanagerRuleSetRuleActionInvokeLambdaOutputReference <a name="MailmanagerRuleSetRuleActionInvokeLambdaOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionInvokeLambdaOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.resetActionFailurePolicy">ResetActionFailurePolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.resetRetryTimeMinutes">ResetRetryTimeMinutes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetActionFailurePolicy` <a name="ResetActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.resetActionFailurePolicy"></a>

```csharp
private void ResetActionFailurePolicy()
```

##### `ResetRetryTimeMinutes` <a name="ResetRetryTimeMinutes" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.resetRetryTimeMinutes"></a>

```csharp
private void ResetRetryTimeMinutes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.actionFailurePolicyInput">ActionFailurePolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.functionArnInput">FunctionArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.invocationTypeInput">InvocationTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.retryTimeMinutesInput">RetryTimeMinutesInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.functionArn">FunctionArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.invocationType">InvocationType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.retryTimeMinutes">RetryTimeMinutes</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda">MailmanagerRuleSetRuleActionInvokeLambda</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionFailurePolicyInput`<sup>Optional</sup> <a name="ActionFailurePolicyInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.actionFailurePolicyInput"></a>

```csharp
public string ActionFailurePolicyInput { get; }
```

- *Type:* string

---

##### `FunctionArnInput`<sup>Optional</sup> <a name="FunctionArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.functionArnInput"></a>

```csharp
public string FunctionArnInput { get; }
```

- *Type:* string

---

##### `InvocationTypeInput`<sup>Optional</sup> <a name="InvocationTypeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.invocationTypeInput"></a>

```csharp
public string InvocationTypeInput { get; }
```

- *Type:* string

---

##### `RetryTimeMinutesInput`<sup>Optional</sup> <a name="RetryTimeMinutesInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.retryTimeMinutesInput"></a>

```csharp
public double RetryTimeMinutesInput { get; }
```

- *Type:* double

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `ActionFailurePolicy`<sup>Required</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; }
```

- *Type:* string

---

##### `FunctionArn`<sup>Required</sup> <a name="FunctionArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.functionArn"></a>

```csharp
public string FunctionArn { get; }
```

- *Type:* string

---

##### `InvocationType`<sup>Required</sup> <a name="InvocationType" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.invocationType"></a>

```csharp
public string InvocationType { get; }
```

- *Type:* string

---

##### `RetryTimeMinutes`<sup>Required</sup> <a name="RetryTimeMinutes" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.retryTimeMinutes"></a>

```csharp
public double RetryTimeMinutes { get; }
```

- *Type:* double

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionInvokeLambda InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda">MailmanagerRuleSetRuleActionInvokeLambda</a>

---


### MailmanagerRuleSetRuleActionList <a name="MailmanagerRuleSetRuleActionList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction">MailmanagerRuleSetRuleAction</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleAction[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction">MailmanagerRuleSetRuleAction</a>[]

---


### MailmanagerRuleSetRuleActionOutputReference <a name="MailmanagerRuleSetRuleActionOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putAddHeader">PutAddHeader</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putArchive">PutArchive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putBounce">PutBounce</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putDeliverToMailbox">PutDeliverToMailbox</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putDeliverToQBusiness">PutDeliverToQBusiness</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putDrop">PutDrop</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putInvokeLambda">PutInvokeLambda</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putPublishToSns">PutPublishToSns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putRelay">PutRelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putReplaceRecipient">PutReplaceRecipient</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putSend">PutSend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putWriteToS3">PutWriteToS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetAddHeader">ResetAddHeader</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetArchive">ResetArchive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetBounce">ResetBounce</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetDeliverToMailbox">ResetDeliverToMailbox</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetDeliverToQBusiness">ResetDeliverToQBusiness</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetDrop">ResetDrop</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetInvokeLambda">ResetInvokeLambda</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetPublishToSns">ResetPublishToSns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetRelay">ResetRelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetReplaceRecipient">ResetReplaceRecipient</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetSend">ResetSend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetWriteToS3">ResetWriteToS3</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAddHeader` <a name="PutAddHeader" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putAddHeader"></a>

```csharp
private void PutAddHeader(IResolvable|MailmanagerRuleSetRuleActionAddHeader[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putAddHeader.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader">MailmanagerRuleSetRuleActionAddHeader</a>[]

---

##### `PutArchive` <a name="PutArchive" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putArchive"></a>

```csharp
private void PutArchive(IResolvable|MailmanagerRuleSetRuleActionArchive[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putArchive.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive">MailmanagerRuleSetRuleActionArchive</a>[]

---

##### `PutBounce` <a name="PutBounce" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putBounce"></a>

```csharp
private void PutBounce(IResolvable|MailmanagerRuleSetRuleActionBounce[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putBounce.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce">MailmanagerRuleSetRuleActionBounce</a>[]

---

##### `PutDeliverToMailbox` <a name="PutDeliverToMailbox" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putDeliverToMailbox"></a>

```csharp
private void PutDeliverToMailbox(IResolvable|MailmanagerRuleSetRuleActionDeliverToMailbox[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putDeliverToMailbox.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox">MailmanagerRuleSetRuleActionDeliverToMailbox</a>[]

---

##### `PutDeliverToQBusiness` <a name="PutDeliverToQBusiness" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putDeliverToQBusiness"></a>

```csharp
private void PutDeliverToQBusiness(IResolvable|MailmanagerRuleSetRuleActionDeliverToQBusiness[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putDeliverToQBusiness.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness">MailmanagerRuleSetRuleActionDeliverToQBusiness</a>[]

---

##### `PutDrop` <a name="PutDrop" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putDrop"></a>

```csharp
private void PutDrop(IResolvable|MailmanagerRuleSetRuleActionDrop[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putDrop.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop">MailmanagerRuleSetRuleActionDrop</a>[]

---

##### `PutInvokeLambda` <a name="PutInvokeLambda" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putInvokeLambda"></a>

```csharp
private void PutInvokeLambda(IResolvable|MailmanagerRuleSetRuleActionInvokeLambda[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putInvokeLambda.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda">MailmanagerRuleSetRuleActionInvokeLambda</a>[]

---

##### `PutPublishToSns` <a name="PutPublishToSns" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putPublishToSns"></a>

```csharp
private void PutPublishToSns(IResolvable|MailmanagerRuleSetRuleActionPublishToSns[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putPublishToSns.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns">MailmanagerRuleSetRuleActionPublishToSns</a>[]

---

##### `PutRelay` <a name="PutRelay" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putRelay"></a>

```csharp
private void PutRelay(IResolvable|MailmanagerRuleSetRuleActionRelay[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putRelay.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay">MailmanagerRuleSetRuleActionRelay</a>[]

---

##### `PutReplaceRecipient` <a name="PutReplaceRecipient" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putReplaceRecipient"></a>

```csharp
private void PutReplaceRecipient(IResolvable|MailmanagerRuleSetRuleActionReplaceRecipient[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putReplaceRecipient.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient">MailmanagerRuleSetRuleActionReplaceRecipient</a>[]

---

##### `PutSend` <a name="PutSend" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putSend"></a>

```csharp
private void PutSend(IResolvable|MailmanagerRuleSetRuleActionSend[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putSend.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend">MailmanagerRuleSetRuleActionSend</a>[]

---

##### `PutWriteToS3` <a name="PutWriteToS3" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putWriteToS3"></a>

```csharp
private void PutWriteToS3(IResolvable|MailmanagerRuleSetRuleActionWriteToS3[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.putWriteToS3.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3">MailmanagerRuleSetRuleActionWriteToS3</a>[]

---

##### `ResetAddHeader` <a name="ResetAddHeader" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetAddHeader"></a>

```csharp
private void ResetAddHeader()
```

##### `ResetArchive` <a name="ResetArchive" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetArchive"></a>

```csharp
private void ResetArchive()
```

##### `ResetBounce` <a name="ResetBounce" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetBounce"></a>

```csharp
private void ResetBounce()
```

##### `ResetDeliverToMailbox` <a name="ResetDeliverToMailbox" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetDeliverToMailbox"></a>

```csharp
private void ResetDeliverToMailbox()
```

##### `ResetDeliverToQBusiness` <a name="ResetDeliverToQBusiness" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetDeliverToQBusiness"></a>

```csharp
private void ResetDeliverToQBusiness()
```

##### `ResetDrop` <a name="ResetDrop" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetDrop"></a>

```csharp
private void ResetDrop()
```

##### `ResetInvokeLambda` <a name="ResetInvokeLambda" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetInvokeLambda"></a>

```csharp
private void ResetInvokeLambda()
```

##### `ResetPublishToSns` <a name="ResetPublishToSns" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetPublishToSns"></a>

```csharp
private void ResetPublishToSns()
```

##### `ResetRelay` <a name="ResetRelay" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetRelay"></a>

```csharp
private void ResetRelay()
```

##### `ResetReplaceRecipient` <a name="ResetReplaceRecipient" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetReplaceRecipient"></a>

```csharp
private void ResetReplaceRecipient()
```

##### `ResetSend` <a name="ResetSend" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetSend"></a>

```csharp
private void ResetSend()
```

##### `ResetWriteToS3` <a name="ResetWriteToS3" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.resetWriteToS3"></a>

```csharp
private void ResetWriteToS3()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.addHeader">AddHeader</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList">MailmanagerRuleSetRuleActionAddHeaderList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.archive">Archive</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList">MailmanagerRuleSetRuleActionArchiveList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.bounce">Bounce</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList">MailmanagerRuleSetRuleActionBounceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.deliverToMailbox">DeliverToMailbox</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList">MailmanagerRuleSetRuleActionDeliverToMailboxList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.deliverToQBusiness">DeliverToQBusiness</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList">MailmanagerRuleSetRuleActionDeliverToQBusinessList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.drop">Drop</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList">MailmanagerRuleSetRuleActionDropList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.invokeLambda">InvokeLambda</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList">MailmanagerRuleSetRuleActionInvokeLambdaList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.publishToSns">PublishToSns</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList">MailmanagerRuleSetRuleActionPublishToSnsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.relay">Relay</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList">MailmanagerRuleSetRuleActionRelayList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.replaceRecipient">ReplaceRecipient</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList">MailmanagerRuleSetRuleActionReplaceRecipientList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.send">Send</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList">MailmanagerRuleSetRuleActionSendList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.writeToS3">WriteToS3</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List">MailmanagerRuleSetRuleActionWriteToS3List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.addHeaderInput">AddHeaderInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader">MailmanagerRuleSetRuleActionAddHeader</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.archiveInput">ArchiveInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive">MailmanagerRuleSetRuleActionArchive</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.bounceInput">BounceInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce">MailmanagerRuleSetRuleActionBounce</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.deliverToMailboxInput">DeliverToMailboxInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox">MailmanagerRuleSetRuleActionDeliverToMailbox</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.deliverToQBusinessInput">DeliverToQBusinessInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness">MailmanagerRuleSetRuleActionDeliverToQBusiness</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.dropInput">DropInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop">MailmanagerRuleSetRuleActionDrop</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.invokeLambdaInput">InvokeLambdaInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda">MailmanagerRuleSetRuleActionInvokeLambda</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.publishToSnsInput">PublishToSnsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns">MailmanagerRuleSetRuleActionPublishToSns</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.relayInput">RelayInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay">MailmanagerRuleSetRuleActionRelay</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.replaceRecipientInput">ReplaceRecipientInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient">MailmanagerRuleSetRuleActionReplaceRecipient</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.sendInput">SendInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend">MailmanagerRuleSetRuleActionSend</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.writeToS3Input">WriteToS3Input</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3">MailmanagerRuleSetRuleActionWriteToS3</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction">MailmanagerRuleSetRuleAction</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AddHeader`<sup>Required</sup> <a name="AddHeader" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.addHeader"></a>

```csharp
public MailmanagerRuleSetRuleActionAddHeaderList AddHeader { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeaderList">MailmanagerRuleSetRuleActionAddHeaderList</a>

---

##### `Archive`<sup>Required</sup> <a name="Archive" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.archive"></a>

```csharp
public MailmanagerRuleSetRuleActionArchiveList Archive { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchiveList">MailmanagerRuleSetRuleActionArchiveList</a>

---

##### `Bounce`<sup>Required</sup> <a name="Bounce" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.bounce"></a>

```csharp
public MailmanagerRuleSetRuleActionBounceList Bounce { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounceList">MailmanagerRuleSetRuleActionBounceList</a>

---

##### `DeliverToMailbox`<sup>Required</sup> <a name="DeliverToMailbox" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.deliverToMailbox"></a>

```csharp
public MailmanagerRuleSetRuleActionDeliverToMailboxList DeliverToMailbox { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailboxList">MailmanagerRuleSetRuleActionDeliverToMailboxList</a>

---

##### `DeliverToQBusiness`<sup>Required</sup> <a name="DeliverToQBusiness" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.deliverToQBusiness"></a>

```csharp
public MailmanagerRuleSetRuleActionDeliverToQBusinessList DeliverToQBusiness { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusinessList">MailmanagerRuleSetRuleActionDeliverToQBusinessList</a>

---

##### `Drop`<sup>Required</sup> <a name="Drop" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.drop"></a>

```csharp
public MailmanagerRuleSetRuleActionDropList Drop { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDropList">MailmanagerRuleSetRuleActionDropList</a>

---

##### `InvokeLambda`<sup>Required</sup> <a name="InvokeLambda" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.invokeLambda"></a>

```csharp
public MailmanagerRuleSetRuleActionInvokeLambdaList InvokeLambda { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambdaList">MailmanagerRuleSetRuleActionInvokeLambdaList</a>

---

##### `PublishToSns`<sup>Required</sup> <a name="PublishToSns" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.publishToSns"></a>

```csharp
public MailmanagerRuleSetRuleActionPublishToSnsList PublishToSns { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList">MailmanagerRuleSetRuleActionPublishToSnsList</a>

---

##### `Relay`<sup>Required</sup> <a name="Relay" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.relay"></a>

```csharp
public MailmanagerRuleSetRuleActionRelayList Relay { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList">MailmanagerRuleSetRuleActionRelayList</a>

---

##### `ReplaceRecipient`<sup>Required</sup> <a name="ReplaceRecipient" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.replaceRecipient"></a>

```csharp
public MailmanagerRuleSetRuleActionReplaceRecipientList ReplaceRecipient { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList">MailmanagerRuleSetRuleActionReplaceRecipientList</a>

---

##### `Send`<sup>Required</sup> <a name="Send" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.send"></a>

```csharp
public MailmanagerRuleSetRuleActionSendList Send { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList">MailmanagerRuleSetRuleActionSendList</a>

---

##### `WriteToS3`<sup>Required</sup> <a name="WriteToS3" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.writeToS3"></a>

```csharp
public MailmanagerRuleSetRuleActionWriteToS3List WriteToS3 { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List">MailmanagerRuleSetRuleActionWriteToS3List</a>

---

##### `AddHeaderInput`<sup>Optional</sup> <a name="AddHeaderInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.addHeaderInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionAddHeader[] AddHeaderInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionAddHeader">MailmanagerRuleSetRuleActionAddHeader</a>[]

---

##### `ArchiveInput`<sup>Optional</sup> <a name="ArchiveInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.archiveInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionArchive[] ArchiveInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionArchive">MailmanagerRuleSetRuleActionArchive</a>[]

---

##### `BounceInput`<sup>Optional</sup> <a name="BounceInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.bounceInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionBounce[] BounceInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionBounce">MailmanagerRuleSetRuleActionBounce</a>[]

---

##### `DeliverToMailboxInput`<sup>Optional</sup> <a name="DeliverToMailboxInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.deliverToMailboxInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDeliverToMailbox[] DeliverToMailboxInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToMailbox">MailmanagerRuleSetRuleActionDeliverToMailbox</a>[]

---

##### `DeliverToQBusinessInput`<sup>Optional</sup> <a name="DeliverToQBusinessInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.deliverToQBusinessInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDeliverToQBusiness[] DeliverToQBusinessInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDeliverToQBusiness">MailmanagerRuleSetRuleActionDeliverToQBusiness</a>[]

---

##### `DropInput`<sup>Optional</sup> <a name="DropInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.dropInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionDrop[] DropInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionDrop">MailmanagerRuleSetRuleActionDrop</a>[]

---

##### `InvokeLambdaInput`<sup>Optional</sup> <a name="InvokeLambdaInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.invokeLambdaInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionInvokeLambda[] InvokeLambdaInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionInvokeLambda">MailmanagerRuleSetRuleActionInvokeLambda</a>[]

---

##### `PublishToSnsInput`<sup>Optional</sup> <a name="PublishToSnsInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.publishToSnsInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionPublishToSns[] PublishToSnsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns">MailmanagerRuleSetRuleActionPublishToSns</a>[]

---

##### `RelayInput`<sup>Optional</sup> <a name="RelayInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.relayInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionRelay[] RelayInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay">MailmanagerRuleSetRuleActionRelay</a>[]

---

##### `ReplaceRecipientInput`<sup>Optional</sup> <a name="ReplaceRecipientInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.replaceRecipientInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionReplaceRecipient[] ReplaceRecipientInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient">MailmanagerRuleSetRuleActionReplaceRecipient</a>[]

---

##### `SendInput`<sup>Optional</sup> <a name="SendInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.sendInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionSend[] SendInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend">MailmanagerRuleSetRuleActionSend</a>[]

---

##### `WriteToS3Input`<sup>Optional</sup> <a name="WriteToS3Input" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.writeToS3Input"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionWriteToS3[] WriteToS3Input { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3">MailmanagerRuleSetRuleActionWriteToS3</a>[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleAction InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction">MailmanagerRuleSetRuleAction</a>

---


### MailmanagerRuleSetRuleActionPublishToSnsList <a name="MailmanagerRuleSetRuleActionPublishToSnsList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionPublishToSnsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionPublishToSnsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns">MailmanagerRuleSetRuleActionPublishToSns</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionPublishToSns[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns">MailmanagerRuleSetRuleActionPublishToSns</a>[]

---


### MailmanagerRuleSetRuleActionPublishToSnsOutputReference <a name="MailmanagerRuleSetRuleActionPublishToSnsOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionPublishToSnsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.resetActionFailurePolicy">ResetActionFailurePolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.resetEncoding">ResetEncoding</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.resetPayloadType">ResetPayloadType</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetActionFailurePolicy` <a name="ResetActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.resetActionFailurePolicy"></a>

```csharp
private void ResetActionFailurePolicy()
```

##### `ResetEncoding` <a name="ResetEncoding" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.resetEncoding"></a>

```csharp
private void ResetEncoding()
```

##### `ResetPayloadType` <a name="ResetPayloadType" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.resetPayloadType"></a>

```csharp
private void ResetPayloadType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.actionFailurePolicyInput">ActionFailurePolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.encodingInput">EncodingInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.payloadTypeInput">PayloadTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.topicArnInput">TopicArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.encoding">Encoding</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.payloadType">PayloadType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.topicArn">TopicArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns">MailmanagerRuleSetRuleActionPublishToSns</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionFailurePolicyInput`<sup>Optional</sup> <a name="ActionFailurePolicyInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.actionFailurePolicyInput"></a>

```csharp
public string ActionFailurePolicyInput { get; }
```

- *Type:* string

---

##### `EncodingInput`<sup>Optional</sup> <a name="EncodingInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.encodingInput"></a>

```csharp
public string EncodingInput { get; }
```

- *Type:* string

---

##### `PayloadTypeInput`<sup>Optional</sup> <a name="PayloadTypeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.payloadTypeInput"></a>

```csharp
public string PayloadTypeInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `TopicArnInput`<sup>Optional</sup> <a name="TopicArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.topicArnInput"></a>

```csharp
public string TopicArnInput { get; }
```

- *Type:* string

---

##### `ActionFailurePolicy`<sup>Required</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; }
```

- *Type:* string

---

##### `Encoding`<sup>Required</sup> <a name="Encoding" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.encoding"></a>

```csharp
public string Encoding { get; }
```

- *Type:* string

---

##### `PayloadType`<sup>Required</sup> <a name="PayloadType" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.payloadType"></a>

```csharp
public string PayloadType { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `TopicArn`<sup>Required</sup> <a name="TopicArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.topicArn"></a>

```csharp
public string TopicArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSnsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionPublishToSns InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionPublishToSns">MailmanagerRuleSetRuleActionPublishToSns</a>

---


### MailmanagerRuleSetRuleActionRelayList <a name="MailmanagerRuleSetRuleActionRelayList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionRelayList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionRelayOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay">MailmanagerRuleSetRuleActionRelay</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionRelay[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay">MailmanagerRuleSetRuleActionRelay</a>[]

---


### MailmanagerRuleSetRuleActionRelayOutputReference <a name="MailmanagerRuleSetRuleActionRelayOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionRelayOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.resetActionFailurePolicy">ResetActionFailurePolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.resetMailFrom">ResetMailFrom</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetActionFailurePolicy` <a name="ResetActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.resetActionFailurePolicy"></a>

```csharp
private void ResetActionFailurePolicy()
```

##### `ResetMailFrom` <a name="ResetMailFrom" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.resetMailFrom"></a>

```csharp
private void ResetMailFrom()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.actionFailurePolicyInput">ActionFailurePolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.mailFromInput">MailFromInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.relayInput">RelayInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.mailFrom">MailFrom</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.relay">Relay</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay">MailmanagerRuleSetRuleActionRelay</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionFailurePolicyInput`<sup>Optional</sup> <a name="ActionFailurePolicyInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.actionFailurePolicyInput"></a>

```csharp
public string ActionFailurePolicyInput { get; }
```

- *Type:* string

---

##### `MailFromInput`<sup>Optional</sup> <a name="MailFromInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.mailFromInput"></a>

```csharp
public string MailFromInput { get; }
```

- *Type:* string

---

##### `RelayInput`<sup>Optional</sup> <a name="RelayInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.relayInput"></a>

```csharp
public string RelayInput { get; }
```

- *Type:* string

---

##### `ActionFailurePolicy`<sup>Required</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; }
```

- *Type:* string

---

##### `MailFrom`<sup>Required</sup> <a name="MailFrom" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.mailFrom"></a>

```csharp
public string MailFrom { get; }
```

- *Type:* string

---

##### `Relay`<sup>Required</sup> <a name="Relay" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.relay"></a>

```csharp
public string Relay { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelayOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionRelay InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionRelay">MailmanagerRuleSetRuleActionRelay</a>

---


### MailmanagerRuleSetRuleActionReplaceRecipientList <a name="MailmanagerRuleSetRuleActionReplaceRecipientList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionReplaceRecipientList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionReplaceRecipientOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient">MailmanagerRuleSetRuleActionReplaceRecipient</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionReplaceRecipient[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient">MailmanagerRuleSetRuleActionReplaceRecipient</a>[]

---


### MailmanagerRuleSetRuleActionReplaceRecipientOutputReference <a name="MailmanagerRuleSetRuleActionReplaceRecipientOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionReplaceRecipientOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.resetReplaceWith">ResetReplaceWith</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetReplaceWith` <a name="ResetReplaceWith" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.resetReplaceWith"></a>

```csharp
private void ResetReplaceWith()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.replaceWithInput">ReplaceWithInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.replaceWith">ReplaceWith</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient">MailmanagerRuleSetRuleActionReplaceRecipient</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ReplaceWithInput`<sup>Optional</sup> <a name="ReplaceWithInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.replaceWithInput"></a>

```csharp
public string[] ReplaceWithInput { get; }
```

- *Type:* string[]

---

##### `ReplaceWith`<sup>Required</sup> <a name="ReplaceWith" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.replaceWith"></a>

```csharp
public string[] ReplaceWith { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipientOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionReplaceRecipient InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionReplaceRecipient">MailmanagerRuleSetRuleActionReplaceRecipient</a>

---


### MailmanagerRuleSetRuleActionSendList <a name="MailmanagerRuleSetRuleActionSendList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionSendList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.get"></a>

```csharp
private MailmanagerRuleSetRuleActionSendOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend">MailmanagerRuleSetRuleActionSend</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionSend[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend">MailmanagerRuleSetRuleActionSend</a>[]

---


### MailmanagerRuleSetRuleActionSendOutputReference <a name="MailmanagerRuleSetRuleActionSendOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionSendOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.resetActionFailurePolicy">ResetActionFailurePolicy</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetActionFailurePolicy` <a name="ResetActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.resetActionFailurePolicy"></a>

```csharp
private void ResetActionFailurePolicy()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.actionFailurePolicyInput">ActionFailurePolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend">MailmanagerRuleSetRuleActionSend</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionFailurePolicyInput`<sup>Optional</sup> <a name="ActionFailurePolicyInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.actionFailurePolicyInput"></a>

```csharp
public string ActionFailurePolicyInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `ActionFailurePolicy`<sup>Required</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSendOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionSend InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionSend">MailmanagerRuleSetRuleActionSend</a>

---


### MailmanagerRuleSetRuleActionWriteToS3List <a name="MailmanagerRuleSetRuleActionWriteToS3List" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionWriteToS3List(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.get"></a>

```csharp
private MailmanagerRuleSetRuleActionWriteToS3OutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3">MailmanagerRuleSetRuleActionWriteToS3</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3List.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionWriteToS3[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3">MailmanagerRuleSetRuleActionWriteToS3</a>[]

---


### MailmanagerRuleSetRuleActionWriteToS3OutputReference <a name="MailmanagerRuleSetRuleActionWriteToS3OutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleActionWriteToS3OutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.resetActionFailurePolicy">ResetActionFailurePolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.resetS3Prefix">ResetS3Prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.resetS3SseKmsKeyId">ResetS3SseKmsKeyId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetActionFailurePolicy` <a name="ResetActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.resetActionFailurePolicy"></a>

```csharp
private void ResetActionFailurePolicy()
```

##### `ResetS3Prefix` <a name="ResetS3Prefix" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.resetS3Prefix"></a>

```csharp
private void ResetS3Prefix()
```

##### `ResetS3SseKmsKeyId` <a name="ResetS3SseKmsKeyId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.resetS3SseKmsKeyId"></a>

```csharp
private void ResetS3SseKmsKeyId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.actionFailurePolicyInput">ActionFailurePolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.roleArnInput">RoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3BucketInput">S3BucketInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3PrefixInput">S3PrefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3SseKmsKeyIdInput">S3SseKmsKeyIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.actionFailurePolicy">ActionFailurePolicy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.roleArn">RoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3Bucket">S3Bucket</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3Prefix">S3Prefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3SseKmsKeyId">S3SseKmsKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3">MailmanagerRuleSetRuleActionWriteToS3</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ActionFailurePolicyInput`<sup>Optional</sup> <a name="ActionFailurePolicyInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.actionFailurePolicyInput"></a>

```csharp
public string ActionFailurePolicyInput { get; }
```

- *Type:* string

---

##### `RoleArnInput`<sup>Optional</sup> <a name="RoleArnInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.roleArnInput"></a>

```csharp
public string RoleArnInput { get; }
```

- *Type:* string

---

##### `S3BucketInput`<sup>Optional</sup> <a name="S3BucketInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3BucketInput"></a>

```csharp
public string S3BucketInput { get; }
```

- *Type:* string

---

##### `S3PrefixInput`<sup>Optional</sup> <a name="S3PrefixInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3PrefixInput"></a>

```csharp
public string S3PrefixInput { get; }
```

- *Type:* string

---

##### `S3SseKmsKeyIdInput`<sup>Optional</sup> <a name="S3SseKmsKeyIdInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3SseKmsKeyIdInput"></a>

```csharp
public string S3SseKmsKeyIdInput { get; }
```

- *Type:* string

---

##### `ActionFailurePolicy`<sup>Required</sup> <a name="ActionFailurePolicy" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.actionFailurePolicy"></a>

```csharp
public string ActionFailurePolicy { get; }
```

- *Type:* string

---

##### `RoleArn`<sup>Required</sup> <a name="RoleArn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.roleArn"></a>

```csharp
public string RoleArn { get; }
```

- *Type:* string

---

##### `S3Bucket`<sup>Required</sup> <a name="S3Bucket" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3Bucket"></a>

```csharp
public string S3Bucket { get; }
```

- *Type:* string

---

##### `S3Prefix`<sup>Required</sup> <a name="S3Prefix" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3Prefix"></a>

```csharp
public string S3Prefix { get; }
```

- *Type:* string

---

##### `S3SseKmsKeyId`<sup>Required</sup> <a name="S3SseKmsKeyId" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.s3SseKmsKeyId"></a>

```csharp
public string S3SseKmsKeyId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3OutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleActionWriteToS3 InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionWriteToS3">MailmanagerRuleSetRuleActionWriteToS3</a>

---


### MailmanagerRuleSetRuleList <a name="MailmanagerRuleSetRuleList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.get"></a>

```csharp
private MailmanagerRuleSetRuleOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule">MailmanagerRuleSetRule</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRule[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule">MailmanagerRuleSetRule</a>[]

---


### MailmanagerRuleSetRuleOutputReference <a name="MailmanagerRuleSetRuleOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.putAction">PutAction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.putCondition">PutCondition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.putUnless">PutUnless</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resetAction">ResetAction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resetCondition">ResetCondition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resetUnless">ResetUnless</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAction` <a name="PutAction" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.putAction"></a>

```csharp
private void PutAction(IResolvable|MailmanagerRuleSetRuleAction[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.putAction.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction">MailmanagerRuleSetRuleAction</a>[]

---

##### `PutCondition` <a name="PutCondition" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.putCondition"></a>

```csharp
private void PutCondition(IResolvable|MailmanagerRuleSetRuleCondition[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.putCondition.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition">MailmanagerRuleSetRuleCondition</a>[]

---

##### `PutUnless` <a name="PutUnless" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.putUnless"></a>

```csharp
private void PutUnless(IResolvable|MailmanagerRuleSetRuleUnless[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.putUnless.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless">MailmanagerRuleSetRuleUnless</a>[]

---

##### `ResetAction` <a name="ResetAction" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resetAction"></a>

```csharp
private void ResetAction()
```

##### `ResetCondition` <a name="ResetCondition" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resetCondition"></a>

```csharp
private void ResetCondition()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resetName"></a>

```csharp
private void ResetName()
```

##### `ResetUnless` <a name="ResetUnless" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.resetUnless"></a>

```csharp
private void ResetUnless()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.action">Action</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList">MailmanagerRuleSetRuleActionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.condition">Condition</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList">MailmanagerRuleSetRuleUnlessList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.unless">Unless</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList">MailmanagerRuleSetRuleUnlessList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.actionInput">ActionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction">MailmanagerRuleSetRuleAction</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.conditionInput">ConditionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition">MailmanagerRuleSetRuleCondition</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.unlessInput">UnlessInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless">MailmanagerRuleSetRuleUnless</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule">MailmanagerRuleSetRule</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Action`<sup>Required</sup> <a name="Action" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.action"></a>

```csharp
public MailmanagerRuleSetRuleActionList Action { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleActionList">MailmanagerRuleSetRuleActionList</a>

---

##### `Condition`<sup>Required</sup> <a name="Condition" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.condition"></a>

```csharp
public MailmanagerRuleSetRuleUnlessList Condition { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList">MailmanagerRuleSetRuleUnlessList</a>

---

##### `Unless`<sup>Required</sup> <a name="Unless" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.unless"></a>

```csharp
public MailmanagerRuleSetRuleUnlessList Unless { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList">MailmanagerRuleSetRuleUnlessList</a>

---

##### `ActionInput`<sup>Optional</sup> <a name="ActionInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.actionInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleAction[] ActionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleAction">MailmanagerRuleSetRuleAction</a>[]

---

##### `ConditionInput`<sup>Optional</sup> <a name="ConditionInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.conditionInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleCondition[] ConditionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleCondition">MailmanagerRuleSetRuleCondition</a>[]

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `UnlessInput`<sup>Optional</sup> <a name="UnlessInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.unlessInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnless[] UnlessInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless">MailmanagerRuleSetRuleUnless</a>[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRule InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRule">MailmanagerRuleSetRule</a>

---


### MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList <a name="MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct</a>[]

---


### MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference <a name="MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.addressListsInput">AddressListsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.attributeInput">AttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.addressLists">AddressLists</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.attribute">Attribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AddressListsInput`<sup>Optional</sup> <a name="AddressListsInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.addressListsInput"></a>

```csharp
public string[] AddressListsInput { get; }
```

- *Type:* string[]

---

##### `AttributeInput`<sup>Optional</sup> <a name="AttributeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.attributeInput"></a>

```csharp
public string AttributeInput { get; }
```

- *Type:* string

---

##### `AddressLists`<sup>Required</sup> <a name="AddressLists" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.addressLists"></a>

```csharp
public string[] AddressLists { get; }
```

- *Type:* string[]

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.attribute"></a>

```csharp
public string Attribute { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct</a>

---


### MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList <a name="MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate</a>[]

---


### MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference <a name="MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.putAnalysis">PutAnalysis</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.putIsInAddressList">PutIsInAddressList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.resetAnalysis">ResetAnalysis</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.resetAttribute">ResetAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.resetIsInAddressList">ResetIsInAddressList</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnalysis` <a name="PutAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.putAnalysis"></a>

```csharp
private void PutAnalysis(IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.putAnalysis.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis</a>[]

---

##### `PutIsInAddressList` <a name="PutIsInAddressList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.putIsInAddressList"></a>

```csharp
private void PutIsInAddressList(IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.putIsInAddressList.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct</a>[]

---

##### `ResetAnalysis` <a name="ResetAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.resetAnalysis"></a>

```csharp
private void ResetAnalysis()
```

##### `ResetAttribute` <a name="ResetAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.resetAttribute"></a>

```csharp
private void ResetAttribute()
```

##### `ResetIsInAddressList` <a name="ResetIsInAddressList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.resetIsInAddressList"></a>

```csharp
private void ResetIsInAddressList()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.analysis">Analysis</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.isInAddressList">IsInAddressList</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.analysisInput">AnalysisInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.attributeInput">AttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.isInAddressListInput">IsInAddressListInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.attribute">Attribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Analysis`<sup>Required</sup> <a name="Analysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.analysis"></a>

```csharp
public MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList Analysis { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList</a>

---

##### `IsInAddressList`<sup>Required</sup> <a name="IsInAddressList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.isInAddressList"></a>

```csharp
public MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList IsInAddressList { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStructList</a>

---

##### `AnalysisInput`<sup>Optional</sup> <a name="AnalysisInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.analysisInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis[] AnalysisInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateAnalysis</a>[]

---

##### `AttributeInput`<sup>Optional</sup> <a name="AttributeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.attributeInput"></a>

```csharp
public string AttributeInput { get; }
```

- *Type:* string

---

##### `IsInAddressListInput`<sup>Optional</sup> <a name="IsInAddressListInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.isInAddressListInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct[] IsInAddressListInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateIsInAddressListStruct</a>[]

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.attribute"></a>

```csharp
public string Attribute { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate</a>

---


### MailmanagerRuleSetRuleUnlessBooleanExpressionList <a name="MailmanagerRuleSetRuleUnlessBooleanExpressionList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpressionList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression">MailmanagerRuleSetRuleUnlessBooleanExpression</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpression[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression">MailmanagerRuleSetRuleUnlessBooleanExpression</a>[]

---


### MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference <a name="MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.putEvaluate">PutEvaluate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.resetEvaluate">ResetEvaluate</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutEvaluate` <a name="PutEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.putEvaluate"></a>

```csharp
private void PutEvaluate(IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.putEvaluate.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate</a>[]

---

##### `ResetEvaluate` <a name="ResetEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.resetEvaluate"></a>

```csharp
private void ResetEvaluate()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.evaluate">Evaluate</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.evaluateInput">EvaluateInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.operatorInput">OperatorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.operator">Operator</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression">MailmanagerRuleSetRuleUnlessBooleanExpression</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Evaluate`<sup>Required</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.evaluate"></a>

```csharp
public MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList Evaluate { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluateList</a>

---

##### `EvaluateInput`<sup>Optional</sup> <a name="EvaluateInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.evaluateInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate[] EvaluateInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate">MailmanagerRuleSetRuleUnlessBooleanExpressionEvaluate</a>[]

---

##### `OperatorInput`<sup>Optional</sup> <a name="OperatorInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.operatorInput"></a>

```csharp
public string OperatorInput { get; }
```

- *Type:* string

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.operator"></a>

```csharp
public string Operator { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpression InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression">MailmanagerRuleSetRuleUnlessBooleanExpression</a>

---


### MailmanagerRuleSetRuleUnlessDmarcExpressionList <a name="MailmanagerRuleSetRuleUnlessDmarcExpressionList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessDmarcExpressionList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression">MailmanagerRuleSetRuleUnlessDmarcExpression</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessDmarcExpression[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression">MailmanagerRuleSetRuleUnlessDmarcExpression</a>[]

---


### MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference <a name="MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.operatorInput">OperatorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.valuesInput">ValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.operator">Operator</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.values">Values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression">MailmanagerRuleSetRuleUnlessDmarcExpression</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OperatorInput`<sup>Optional</sup> <a name="OperatorInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.operatorInput"></a>

```csharp
public string OperatorInput { get; }
```

- *Type:* string

---

##### `ValuesInput`<sup>Optional</sup> <a name="ValuesInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.valuesInput"></a>

```csharp
public string[] ValuesInput { get; }
```

- *Type:* string[]

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.operator"></a>

```csharp
public string Operator { get; }
```

- *Type:* string

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.values"></a>

```csharp
public string[] Values { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessDmarcExpression InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression">MailmanagerRuleSetRuleUnlessDmarcExpression</a>

---


### MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList <a name="MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate">MailmanagerRuleSetRuleUnlessIpExpressionEvaluate</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessIpExpressionEvaluate[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate">MailmanagerRuleSetRuleUnlessIpExpressionEvaluate</a>[]

---


### MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference <a name="MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.attributeInput">AttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.attribute">Attribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate">MailmanagerRuleSetRuleUnlessIpExpressionEvaluate</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AttributeInput`<sup>Optional</sup> <a name="AttributeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.attributeInput"></a>

```csharp
public string AttributeInput { get; }
```

- *Type:* string

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.attribute"></a>

```csharp
public string Attribute { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessIpExpressionEvaluate InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate">MailmanagerRuleSetRuleUnlessIpExpressionEvaluate</a>

---


### MailmanagerRuleSetRuleUnlessIpExpressionList <a name="MailmanagerRuleSetRuleUnlessIpExpressionList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessIpExpressionList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessIpExpressionOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression">MailmanagerRuleSetRuleUnlessIpExpression</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessIpExpression[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression">MailmanagerRuleSetRuleUnlessIpExpression</a>[]

---


### MailmanagerRuleSetRuleUnlessIpExpressionOutputReference <a name="MailmanagerRuleSetRuleUnlessIpExpressionOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessIpExpressionOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.putEvaluate">PutEvaluate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.resetEvaluate">ResetEvaluate</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutEvaluate` <a name="PutEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.putEvaluate"></a>

```csharp
private void PutEvaluate(IResolvable|MailmanagerRuleSetRuleUnlessIpExpressionEvaluate[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.putEvaluate.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate">MailmanagerRuleSetRuleUnlessIpExpressionEvaluate</a>[]

---

##### `ResetEvaluate` <a name="ResetEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.resetEvaluate"></a>

```csharp
private void ResetEvaluate()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.evaluate">Evaluate</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList">MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.evaluateInput">EvaluateInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate">MailmanagerRuleSetRuleUnlessIpExpressionEvaluate</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.operatorInput">OperatorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.valuesInput">ValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.operator">Operator</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.values">Values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression">MailmanagerRuleSetRuleUnlessIpExpression</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Evaluate`<sup>Required</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.evaluate"></a>

```csharp
public MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList Evaluate { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList">MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList</a>

---

##### `EvaluateInput`<sup>Optional</sup> <a name="EvaluateInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.evaluateInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessIpExpressionEvaluate[] EvaluateInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluate">MailmanagerRuleSetRuleUnlessIpExpressionEvaluate</a>[]

---

##### `OperatorInput`<sup>Optional</sup> <a name="OperatorInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.operatorInput"></a>

```csharp
public string OperatorInput { get; }
```

- *Type:* string

---

##### `ValuesInput`<sup>Optional</sup> <a name="ValuesInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.valuesInput"></a>

```csharp
public string[] ValuesInput { get; }
```

- *Type:* string[]

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.operator"></a>

```csharp
public string Operator { get; }
```

- *Type:* string

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.values"></a>

```csharp
public string[] Values { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessIpExpression InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression">MailmanagerRuleSetRuleUnlessIpExpression</a>

---


### MailmanagerRuleSetRuleUnlessList <a name="MailmanagerRuleSetRuleUnlessList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless">MailmanagerRuleSetRuleUnless</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnless[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless">MailmanagerRuleSetRuleUnless</a>[]

---


### MailmanagerRuleSetRuleUnlessNumberExpressionList <a name="MailmanagerRuleSetRuleUnlessNumberExpressionList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessNumberExpressionList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression">MailmanagerRuleSetRuleUnlessNumberExpression</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessNumberExpression[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression">MailmanagerRuleSetRuleUnlessNumberExpression</a>[]

---


### MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference <a name="MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.putEvaluate">PutEvaluate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.resetEvaluate">ResetEvaluate</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutEvaluate` <a name="PutEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.putEvaluate"></a>

```csharp
private void PutEvaluate(IResolvable|MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.putEvaluate.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate">MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate</a>[]

---

##### `ResetEvaluate` <a name="ResetEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.resetEvaluate"></a>

```csharp
private void ResetEvaluate()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.evaluate">Evaluate</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList">MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.evaluateInput">EvaluateInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate">MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.operatorInput">OperatorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.valueInput">ValueInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.operator">Operator</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.value">Value</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression">MailmanagerRuleSetRuleUnlessNumberExpression</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Evaluate`<sup>Required</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.evaluate"></a>

```csharp
public MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList Evaluate { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList">MailmanagerRuleSetRuleUnlessIpExpressionEvaluateList</a>

---

##### `EvaluateInput`<sup>Optional</sup> <a name="EvaluateInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.evaluateInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate[] EvaluateInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate">MailmanagerRuleSetRuleUnlessNumberExpressionEvaluate</a>[]

---

##### `OperatorInput`<sup>Optional</sup> <a name="OperatorInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.operatorInput"></a>

```csharp
public string OperatorInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.valueInput"></a>

```csharp
public double ValueInput { get; }
```

- *Type:* double

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.operator"></a>

```csharp
public string Operator { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.value"></a>

```csharp
public double Value { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessNumberExpression InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression">MailmanagerRuleSetRuleUnlessNumberExpression</a>

---


### MailmanagerRuleSetRuleUnlessOutputReference <a name="MailmanagerRuleSetRuleUnlessOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putBooleanExpression">PutBooleanExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putDmarcExpression">PutDmarcExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putIpExpression">PutIpExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putNumberExpression">PutNumberExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putStringExpression">PutStringExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putVerdictExpression">PutVerdictExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetBooleanExpression">ResetBooleanExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetDmarcExpression">ResetDmarcExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetIpExpression">ResetIpExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetNumberExpression">ResetNumberExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetStringExpression">ResetStringExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetVerdictExpression">ResetVerdictExpression</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBooleanExpression` <a name="PutBooleanExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putBooleanExpression"></a>

```csharp
private void PutBooleanExpression(IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpression[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putBooleanExpression.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression">MailmanagerRuleSetRuleUnlessBooleanExpression</a>[]

---

##### `PutDmarcExpression` <a name="PutDmarcExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putDmarcExpression"></a>

```csharp
private void PutDmarcExpression(IResolvable|MailmanagerRuleSetRuleUnlessDmarcExpression[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putDmarcExpression.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression">MailmanagerRuleSetRuleUnlessDmarcExpression</a>[]

---

##### `PutIpExpression` <a name="PutIpExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putIpExpression"></a>

```csharp
private void PutIpExpression(IResolvable|MailmanagerRuleSetRuleUnlessIpExpression[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putIpExpression.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression">MailmanagerRuleSetRuleUnlessIpExpression</a>[]

---

##### `PutNumberExpression` <a name="PutNumberExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putNumberExpression"></a>

```csharp
private void PutNumberExpression(IResolvable|MailmanagerRuleSetRuleUnlessNumberExpression[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putNumberExpression.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression">MailmanagerRuleSetRuleUnlessNumberExpression</a>[]

---

##### `PutStringExpression` <a name="PutStringExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putStringExpression"></a>

```csharp
private void PutStringExpression(IResolvable|MailmanagerRuleSetRuleUnlessStringExpression[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putStringExpression.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression">MailmanagerRuleSetRuleUnlessStringExpression</a>[]

---

##### `PutVerdictExpression` <a name="PutVerdictExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putVerdictExpression"></a>

```csharp
private void PutVerdictExpression(IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpression[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.putVerdictExpression.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression">MailmanagerRuleSetRuleUnlessVerdictExpression</a>[]

---

##### `ResetBooleanExpression` <a name="ResetBooleanExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetBooleanExpression"></a>

```csharp
private void ResetBooleanExpression()
```

##### `ResetDmarcExpression` <a name="ResetDmarcExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetDmarcExpression"></a>

```csharp
private void ResetDmarcExpression()
```

##### `ResetIpExpression` <a name="ResetIpExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetIpExpression"></a>

```csharp
private void ResetIpExpression()
```

##### `ResetNumberExpression` <a name="ResetNumberExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetNumberExpression"></a>

```csharp
private void ResetNumberExpression()
```

##### `ResetStringExpression` <a name="ResetStringExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetStringExpression"></a>

```csharp
private void ResetStringExpression()
```

##### `ResetVerdictExpression` <a name="ResetVerdictExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.resetVerdictExpression"></a>

```csharp
private void ResetVerdictExpression()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.booleanExpression">BooleanExpression</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList">MailmanagerRuleSetRuleUnlessBooleanExpressionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.dmarcExpression">DmarcExpression</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList">MailmanagerRuleSetRuleUnlessDmarcExpressionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.ipExpression">IpExpression</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList">MailmanagerRuleSetRuleUnlessIpExpressionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.numberExpression">NumberExpression</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList">MailmanagerRuleSetRuleUnlessNumberExpressionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.stringExpression">StringExpression</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList">MailmanagerRuleSetRuleUnlessStringExpressionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.verdictExpression">VerdictExpression</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList">MailmanagerRuleSetRuleUnlessVerdictExpressionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.booleanExpressionInput">BooleanExpressionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression">MailmanagerRuleSetRuleUnlessBooleanExpression</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.dmarcExpressionInput">DmarcExpressionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression">MailmanagerRuleSetRuleUnlessDmarcExpression</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.ipExpressionInput">IpExpressionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression">MailmanagerRuleSetRuleUnlessIpExpression</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.numberExpressionInput">NumberExpressionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression">MailmanagerRuleSetRuleUnlessNumberExpression</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.stringExpressionInput">StringExpressionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression">MailmanagerRuleSetRuleUnlessStringExpression</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.verdictExpressionInput">VerdictExpressionInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression">MailmanagerRuleSetRuleUnlessVerdictExpression</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless">MailmanagerRuleSetRuleUnless</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BooleanExpression`<sup>Required</sup> <a name="BooleanExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.booleanExpression"></a>

```csharp
public MailmanagerRuleSetRuleUnlessBooleanExpressionList BooleanExpression { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpressionList">MailmanagerRuleSetRuleUnlessBooleanExpressionList</a>

---

##### `DmarcExpression`<sup>Required</sup> <a name="DmarcExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.dmarcExpression"></a>

```csharp
public MailmanagerRuleSetRuleUnlessDmarcExpressionList DmarcExpression { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpressionList">MailmanagerRuleSetRuleUnlessDmarcExpressionList</a>

---

##### `IpExpression`<sup>Required</sup> <a name="IpExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.ipExpression"></a>

```csharp
public MailmanagerRuleSetRuleUnlessIpExpressionList IpExpression { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpressionList">MailmanagerRuleSetRuleUnlessIpExpressionList</a>

---

##### `NumberExpression`<sup>Required</sup> <a name="NumberExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.numberExpression"></a>

```csharp
public MailmanagerRuleSetRuleUnlessNumberExpressionList NumberExpression { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpressionList">MailmanagerRuleSetRuleUnlessNumberExpressionList</a>

---

##### `StringExpression`<sup>Required</sup> <a name="StringExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.stringExpression"></a>

```csharp
public MailmanagerRuleSetRuleUnlessStringExpressionList StringExpression { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList">MailmanagerRuleSetRuleUnlessStringExpressionList</a>

---

##### `VerdictExpression`<sup>Required</sup> <a name="VerdictExpression" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.verdictExpression"></a>

```csharp
public MailmanagerRuleSetRuleUnlessVerdictExpressionList VerdictExpression { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList">MailmanagerRuleSetRuleUnlessVerdictExpressionList</a>

---

##### `BooleanExpressionInput`<sup>Optional</sup> <a name="BooleanExpressionInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.booleanExpressionInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessBooleanExpression[] BooleanExpressionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessBooleanExpression">MailmanagerRuleSetRuleUnlessBooleanExpression</a>[]

---

##### `DmarcExpressionInput`<sup>Optional</sup> <a name="DmarcExpressionInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.dmarcExpressionInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessDmarcExpression[] DmarcExpressionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessDmarcExpression">MailmanagerRuleSetRuleUnlessDmarcExpression</a>[]

---

##### `IpExpressionInput`<sup>Optional</sup> <a name="IpExpressionInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.ipExpressionInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessIpExpression[] IpExpressionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessIpExpression">MailmanagerRuleSetRuleUnlessIpExpression</a>[]

---

##### `NumberExpressionInput`<sup>Optional</sup> <a name="NumberExpressionInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.numberExpressionInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessNumberExpression[] NumberExpressionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessNumberExpression">MailmanagerRuleSetRuleUnlessNumberExpression</a>[]

---

##### `StringExpressionInput`<sup>Optional</sup> <a name="StringExpressionInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.stringExpressionInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpression[] StringExpressionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression">MailmanagerRuleSetRuleUnlessStringExpression</a>[]

---

##### `VerdictExpressionInput`<sup>Optional</sup> <a name="VerdictExpressionInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.verdictExpressionInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpression[] VerdictExpressionInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression">MailmanagerRuleSetRuleUnlessVerdictExpression</a>[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnless InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnless">MailmanagerRuleSetRuleUnless</a>

---


### MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList <a name="MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis</a>[]

---


### MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference <a name="MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.analyzerInput">AnalyzerInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.resultFieldInput">ResultFieldInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.analyzer">Analyzer</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.resultField">ResultField</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AnalyzerInput`<sup>Optional</sup> <a name="AnalyzerInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.analyzerInput"></a>

```csharp
public string AnalyzerInput { get; }
```

- *Type:* string

---

##### `ResultFieldInput`<sup>Optional</sup> <a name="ResultFieldInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.resultFieldInput"></a>

```csharp
public string ResultFieldInput { get; }
```

- *Type:* string

---

##### `Analyzer`<sup>Required</sup> <a name="Analyzer" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.analyzer"></a>

```csharp
public string Analyzer { get; }
```

- *Type:* string

---

##### `ResultField`<sup>Required</sup> <a name="ResultField" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.resultField"></a>

```csharp
public string ResultField { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis</a>

---


### MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList <a name="MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate">MailmanagerRuleSetRuleUnlessStringExpressionEvaluate</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluate[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate">MailmanagerRuleSetRuleUnlessStringExpressionEvaluate</a>[]

---


### MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference <a name="MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.putAnalysis">PutAnalysis</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resetAnalysis">ResetAnalysis</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resetAttribute">ResetAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resetClientCertificateAttribute">ResetClientCertificateAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resetMimeHeaderAttribute">ResetMimeHeaderAttribute</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnalysis` <a name="PutAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.putAnalysis"></a>

```csharp
private void PutAnalysis(IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.putAnalysis.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis</a>[]

---

##### `ResetAnalysis` <a name="ResetAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resetAnalysis"></a>

```csharp
private void ResetAnalysis()
```

##### `ResetAttribute` <a name="ResetAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resetAttribute"></a>

```csharp
private void ResetAttribute()
```

##### `ResetClientCertificateAttribute` <a name="ResetClientCertificateAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resetClientCertificateAttribute"></a>

```csharp
private void ResetClientCertificateAttribute()
```

##### `ResetMimeHeaderAttribute` <a name="ResetMimeHeaderAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.resetMimeHeaderAttribute"></a>

```csharp
private void ResetMimeHeaderAttribute()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.analysis">Analysis</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.analysisInput">AnalysisInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.attributeInput">AttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.clientCertificateAttributeInput">ClientCertificateAttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.mimeHeaderAttributeInput">MimeHeaderAttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.attribute">Attribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.clientCertificateAttribute">ClientCertificateAttribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.mimeHeaderAttribute">MimeHeaderAttribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate">MailmanagerRuleSetRuleUnlessStringExpressionEvaluate</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Analysis`<sup>Required</sup> <a name="Analysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.analysis"></a>

```csharp
public MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList Analysis { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList</a>

---

##### `AnalysisInput`<sup>Optional</sup> <a name="AnalysisInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.analysisInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis[] AnalysisInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysis</a>[]

---

##### `AttributeInput`<sup>Optional</sup> <a name="AttributeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.attributeInput"></a>

```csharp
public string AttributeInput { get; }
```

- *Type:* string

---

##### `ClientCertificateAttributeInput`<sup>Optional</sup> <a name="ClientCertificateAttributeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.clientCertificateAttributeInput"></a>

```csharp
public string ClientCertificateAttributeInput { get; }
```

- *Type:* string

---

##### `MimeHeaderAttributeInput`<sup>Optional</sup> <a name="MimeHeaderAttributeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.mimeHeaderAttributeInput"></a>

```csharp
public string MimeHeaderAttributeInput { get; }
```

- *Type:* string

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.attribute"></a>

```csharp
public string Attribute { get; }
```

- *Type:* string

---

##### `ClientCertificateAttribute`<sup>Required</sup> <a name="ClientCertificateAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.clientCertificateAttribute"></a>

```csharp
public string ClientCertificateAttribute { get; }
```

- *Type:* string

---

##### `MimeHeaderAttribute`<sup>Required</sup> <a name="MimeHeaderAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.mimeHeaderAttribute"></a>

```csharp
public string MimeHeaderAttribute { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluate InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate">MailmanagerRuleSetRuleUnlessStringExpressionEvaluate</a>

---


### MailmanagerRuleSetRuleUnlessStringExpressionList <a name="MailmanagerRuleSetRuleUnlessStringExpressionList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessStringExpressionList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessStringExpressionOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression">MailmanagerRuleSetRuleUnlessStringExpression</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpression[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression">MailmanagerRuleSetRuleUnlessStringExpression</a>[]

---


### MailmanagerRuleSetRuleUnlessStringExpressionOutputReference <a name="MailmanagerRuleSetRuleUnlessStringExpressionOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessStringExpressionOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.putEvaluate">PutEvaluate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.resetEvaluate">ResetEvaluate</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutEvaluate` <a name="PutEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.putEvaluate"></a>

```csharp
private void PutEvaluate(IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluate[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.putEvaluate.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate">MailmanagerRuleSetRuleUnlessStringExpressionEvaluate</a>[]

---

##### `ResetEvaluate` <a name="ResetEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.resetEvaluate"></a>

```csharp
private void ResetEvaluate()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.evaluate">Evaluate</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.evaluateInput">EvaluateInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate">MailmanagerRuleSetRuleUnlessStringExpressionEvaluate</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.operatorInput">OperatorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.valuesInput">ValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.operator">Operator</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.values">Values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression">MailmanagerRuleSetRuleUnlessStringExpression</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Evaluate`<sup>Required</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.evaluate"></a>

```csharp
public MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList Evaluate { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateList</a>

---

##### `EvaluateInput`<sup>Optional</sup> <a name="EvaluateInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.evaluateInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpressionEvaluate[] EvaluateInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluate">MailmanagerRuleSetRuleUnlessStringExpressionEvaluate</a>[]

---

##### `OperatorInput`<sup>Optional</sup> <a name="OperatorInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.operatorInput"></a>

```csharp
public string OperatorInput { get; }
```

- *Type:* string

---

##### `ValuesInput`<sup>Optional</sup> <a name="ValuesInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.valuesInput"></a>

```csharp
public string[] ValuesInput { get; }
```

- *Type:* string[]

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.operator"></a>

```csharp
public string Operator { get; }
```

- *Type:* string

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.values"></a>

```csharp
public string[] Values { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessStringExpression InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpression">MailmanagerRuleSetRuleUnlessStringExpression</a>

---


### MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList <a name="MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate</a>[]

---


### MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference <a name="MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.putAnalysis">PutAnalysis</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.resetAnalysis">ResetAnalysis</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.resetAttribute">ResetAttribute</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnalysis` <a name="PutAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.putAnalysis"></a>

```csharp
private void PutAnalysis(IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.putAnalysis.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis</a>[]

---

##### `ResetAnalysis` <a name="ResetAnalysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.resetAnalysis"></a>

```csharp
private void ResetAnalysis()
```

##### `ResetAttribute` <a name="ResetAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.resetAttribute"></a>

```csharp
private void ResetAttribute()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.analysis">Analysis</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.analysisInput">AnalysisInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.attributeInput">AttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.attribute">Attribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Analysis`<sup>Required</sup> <a name="Analysis" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.analysis"></a>

```csharp
public MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList Analysis { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList">MailmanagerRuleSetRuleUnlessStringExpressionEvaluateAnalysisList</a>

---

##### `AnalysisInput`<sup>Optional</sup> <a name="AnalysisInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.analysisInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis[] AnalysisInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateAnalysis</a>[]

---

##### `AttributeInput`<sup>Optional</sup> <a name="AttributeInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.attributeInput"></a>

```csharp
public string AttributeInput { get; }
```

- *Type:* string

---

##### `Attribute`<sup>Required</sup> <a name="Attribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.attribute"></a>

```csharp
public string Attribute { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate</a>

---


### MailmanagerRuleSetRuleUnlessVerdictExpressionList <a name="MailmanagerRuleSetRuleUnlessVerdictExpressionList" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessVerdictExpressionList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.get"></a>

```csharp
private MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression">MailmanagerRuleSetRuleUnlessVerdictExpression</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionList.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpression[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression">MailmanagerRuleSetRuleUnlessVerdictExpression</a>[]

---


### MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference <a name="MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.putEvaluate">PutEvaluate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.resetEvaluate">ResetEvaluate</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutEvaluate` <a name="PutEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.putEvaluate"></a>

```csharp
private void PutEvaluate(IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.putEvaluate.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate</a>[]

---

##### `ResetEvaluate` <a name="ResetEvaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.resetEvaluate"></a>

```csharp
private void ResetEvaluate()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.evaluate">Evaluate</a></code> | <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.evaluateInput">EvaluateInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.operatorInput">OperatorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.valuesInput">ValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.operator">Operator</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.values">Values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression">MailmanagerRuleSetRuleUnlessVerdictExpression</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Evaluate`<sup>Required</sup> <a name="Evaluate" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.evaluate"></a>

```csharp
public MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList Evaluate { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluateList</a>

---

##### `EvaluateInput`<sup>Optional</sup> <a name="EvaluateInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.evaluateInput"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate[] EvaluateInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate">MailmanagerRuleSetRuleUnlessVerdictExpressionEvaluate</a>[]

---

##### `OperatorInput`<sup>Optional</sup> <a name="OperatorInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.operatorInput"></a>

```csharp
public string OperatorInput { get; }
```

- *Type:* string

---

##### `ValuesInput`<sup>Optional</sup> <a name="ValuesInput" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.valuesInput"></a>

```csharp
public string[] ValuesInput { get; }
```

- *Type:* string[]

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.operator"></a>

```csharp
public string Operator { get; }
```

- *Type:* string

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.values"></a>

```csharp
public string[] Values { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpressionOutputReference.property.internalValue"></a>

```csharp
public IResolvable|MailmanagerRuleSetRuleUnlessVerdictExpression InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.mailmanagerRuleSet.MailmanagerRuleSetRuleUnlessVerdictExpression">MailmanagerRuleSetRuleUnlessVerdictExpression</a>

---



